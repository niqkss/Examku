import type { ParsedSchoolQuestion } from "@/lib/security";

function cropCanvasRegion(
  source: HTMLCanvasElement | HTMLImageElement,
  sourceWidth: number,
  sourceHeight: number,
  box: [number, number, number, number]
): string | undefined {
  const [ymin, xmin, ymax, xmax] = box;
  const pad = 20; // 2% padding on 0..1000 scale so diagram labels stay intact
  const y0 = Math.max(0, ymin - pad) / 1000;
  const x0 = Math.max(0, xmin - pad) / 1000;
  const y1 = Math.min(1000, ymax + pad) / 1000;
  const x1 = Math.min(1000, xmax + pad) / 1000;

  const sx = Math.floor(x0 * sourceWidth);
  const sy = Math.floor(y0 * sourceHeight);
  const sw = Math.max(20, Math.floor((x1 - x0) * sourceWidth));
  const sh = Math.max(20, Math.floor((y1 - y0) * sourceHeight));

  const cropCanvas = document.createElement("canvas");
  // Cap width at 640px so cropped diagrams stay crisp yet lightweight for localStorage
  const scaleOut = sw > 640 ? 640 / sw : 1;
  cropCanvas.width = Math.max(1, Math.floor(sw * scaleOut));
  cropCanvas.height = Math.max(1, Math.floor(sh * scaleOut));

  const ctx = cropCanvas.getContext("2d");
  if (!ctx) return undefined;

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, cropCanvas.width, cropCanvas.height);
  ctx.drawImage(
    source,
    sx,
    sy,
    sw,
    sh,
    0,
    0,
    cropCanvas.width,
    cropCanvas.height
  );

  const dataUrl = cropCanvas.toDataURL("image/webp", 0.85);
  cropCanvas.width = 0;
  cropCanvas.height = 0;
  return dataUrl;
}

/**
 * Crops real question diagrams/graphs from the uploaded PDF or photo
 * using the [ymin, xmin, ymax, xmax] bounding boxes returned by Gemini.
 */
export async function attachCroppedDiagrams(
  file: File,
  questions: ParsedSchoolQuestion[]
): Promise<ParsedSchoolQuestion[]> {
  const hasAnyBoxes = questions.some((q) => Boolean(q.diagramBox));
  if (!hasAnyBoxes) return questions;

  const lowerName = file.name.toLowerCase();
  const isPdf = lowerName.endsWith(".pdf") || file.type === "application/pdf";

  if (isPdf) {
    try {
      const pdfjsLib = await import("pdfjs-dist");
      pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

      const pdf = await pdfjsLib.getDocument({
        data: await file.arrayBuffer(),
      }).promise;

      // Group question indices by pageNumber so each needed page is rendered only once
      const byPage = new Map<number, number[]>();
      questions.forEach((q, idx) => {
        if (!q.diagramBox) return;
        const pageNum = Math.min(Math.max(1, q.pageNumber ?? 1), pdf.numPages);
        const list = byPage.get(pageNum) ?? [];
        list.push(idx);
        byPage.set(pageNum, list);
      });

      const result = [...questions];

      for (const [pageNum, indices] of byPage.entries()) {
        const page = await pdf.getPage(pageNum);
        const viewport = page.getViewport({ scale: 1.6 });

        const pageCanvas = document.createElement("canvas");
        pageCanvas.width = Math.floor(viewport.width);
        pageCanvas.height = Math.floor(viewport.height);
        const ctx = pageCanvas.getContext("2d");

        if (ctx) {
          await page.render({ canvas: pageCanvas, canvasContext: ctx, viewport })
            .promise;

          for (const idx of indices) {
            const box = result[idx].diagramBox;
            if (!box) continue;
            const cropped = cropCanvasRegion(
              pageCanvas,
              pageCanvas.width,
              pageCanvas.height,
              box
            );
            if (cropped) {
              result[idx] = { ...result[idx], diagramImage: cropped };
            }
          }
        }

        pageCanvas.width = 0;
        pageCanvas.height = 0;
      }

      return result;
    } catch {
      return questions;
    }
  }

  if (file.type.startsWith("image/")) {
    const objectUrl = URL.createObjectURL(file);
    try {
      const img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = () => reject(new Error("Image load failed"));
        el.src = objectUrl;
      });

      return questions.map((q) => {
        if (!q.diagramBox) return q;
        const cropped = cropCanvasRegion(
          img,
          img.naturalWidth,
          img.naturalHeight,
          q.diagramBox
        );
        return cropped ? { ...q, diagramImage: cropped } : q;
      });
    } catch {
      return questions;
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  }

  return questions;
}
