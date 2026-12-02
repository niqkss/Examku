export interface ClientOcrResult {
  text: string;
  engine: "browser_pdf_text" | "browser_tesseract_ocr";
  pagesProcessed: number;
}

function isWatermarkLine(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed) return true;
  return (
    /^join\s+spm/i.test(trimmed) ||
    /t\.me\//i.test(trimmed) ||
    /https?:\/\//i.test(trimmed) ||
    /spmpaper/i.test(trimmed) ||
    /^sulit\b/i.test(trimmed) ||
    /^\[?lihat halaman sebelah/i.test(trimmed) ||
    /^\d{1,3}$/.test(trimmed)
  );
}

/**
 * Filters out gibberish lines produced when Tesseract OCR tries to read
 * illustrations/diagrams (e.g. "CNH Ni AE 3 vg IL} AY SH LEN 0A IF ...").
 */
function isDiagramNoiseLine(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed) return true;

  // Keep valid question/option starts
  if (/^(?:[A-D][\.\)]?\s+\S+|\d{1,2}[\.\)]?\s+[A-Za-z(])/.test(trimmed)) {
    return false;
  }

  // High density of OCR pipe/brace/backslash artifacts
  const symbolHits = (trimmed.match(/[|{}\[\]\\~]/g) ?? []).length;
  if (symbolHits >= 2) return true;

  const tokens = trimmed.split(/\s+/);
  if (tokens.length >= 4) {
    const noisyTokens = tokens.filter(
      (tok) =>
        tok.length <= 2 ||
        /^[A-Z0-9]{2,4}[);:,|}]*$/.test(tok) ||
        /^[^a-zA-Z0-9]+$/.test(tok)
    );
    if (noisyTokens.length / tokens.length > 0.45) {
      return true;
    }
  }

  return false;
}

function cleanOcrText(raw: string): string {
  return raw
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => !isWatermarkLine(l) && !isDiagramNoiseLine(l))
    .join("\n");
}

function hasUsefulExtractedText(text: string): boolean {
  const nonWatermark = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => !isWatermarkLine(l));

  const joined = nonWatermark.join(" ").trim();
  return (
    joined.length >= 120 ||
    nonWatermark.some((l) => l.length >= 20 && /\d/.test(l))
  );
}

/**
 * Runs 100% free, unlimited offline text extraction / OCR in the browser
 * using PDF.js and Tesseract.js — zero API keys or external quotas required.
 */
export async function extractTextWithClientOcr(
  file: File,
  onProgress?: (status: string) => void
): Promise<ClientOcrResult> {
  const lowerName = file.name.toLowerCase();
  const isPdf = lowerName.endsWith(".pdf") || file.type === "application/pdf";

  if (isPdf) {
    onProgress?.("Offline PDF: loading document...");
    const pdfjsLib = await import("pdfjs-dist");
    pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    const totalPages = Math.min(pdf.numPages, 60);

    // 1. Try PDF.js text layer first (handles compressed FlateDecode text PDFs instantly)
    const textPages: string[] = [];
    for (let i = 1; i <= totalPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      const pageLines = content.items
        .map((item) => ("str" in item ? item.str : ""))
        .join(" ");
      textPages.push(pageLines);
    }

    const combinedTextLayer = textPages.join("\n").trim();
    if (hasUsefulExtractedText(combinedTextLayer)) {
      return {
        text: combinedTextLayer,
        engine: "browser_pdf_text",
        pagesProcessed: totalPages,
      };
    }

    // 2. Scanned image PDF: render each page to canvas & run Tesseract OCR locally
    onProgress?.("Offline OCR: initializing Tesseract engine...");
    const { createWorker } = await import("tesseract.js");
    const worker = await createWorker("eng");
    const ocrPages: string[] = [];

    try {
      for (let i = 1; i <= totalPages; i++) {
        onProgress?.(`Offline OCR: scanning page ${i} of ${totalPages}...`);
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale: 1.75 });

        const canvas = document.createElement("canvas");
        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);
        const ctx = canvas.getContext("2d");

        if (ctx) {
          await page.render({ canvas, canvasContext: ctx, viewport }).promise;
          const { data } = await worker.recognize(canvas);
          if (data?.text?.trim()) {
            ocrPages.push(data.text.trim());
          }
        }

        // Release canvas memory immediately between pages
        canvas.width = 0;
        canvas.height = 0;
      }
    } finally {
      await worker.terminate();
    }

    return {
      text: cleanOcrText(ocrPages.join("\n\n")),
      engine: "browser_tesseract_ocr",
      pagesProcessed: totalPages,
    };
  }

  // Image file OCR
  onProgress?.("Offline OCR: reading image text...");
  const { createWorker } = await import("tesseract.js");
  const worker = await createWorker("eng");
  try {
    const { data } = await worker.recognize(file);
    return {
      text: cleanOcrText(data?.text?.trim() || ""),
      engine: "browser_tesseract_ocr",
      pagesProcessed: 1,
    };
  } finally {
    await worker.terminate();
  }
}
