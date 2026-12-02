import { toast } from "sonner";

import { attachCroppedDiagrams } from "@/lib/crop-diagrams";
import type { Language } from "@/lib/i18n";
import { sanitizeText } from "@/lib/security";
import {
  useExamkuStore,
  type CustomSchoolPaper,
} from "@/store/use-examku-store";

export type QuotaInfo = {
  signedIn: boolean;
  used: number;
  limit: number;
  remaining: number;
  hasGeminiKey: boolean;
};

/**
 * Runs school paper ML extraction, diagram cropping, and Neon DB persistence
 * at module scope so navigating to other menus never cancels or crashes the scan.
 */
export async function startBackgroundPaperDeployment(params: {
  file: File;
  title: string;
  schoolName: string;
  subjectId: string;
  form: 0 | 4 | 5;
  lang: Language;
  previewImg?: string;
  onQuotaUpdate?: (quota: QuotaInfo) => void;
}) {
  const { file, title, schoolName, subjectId, form, lang, previewImg, onQuotaUpdate } =
    params;
  const store = useExamkuStore.getState();

  const cleanTitle =
    sanitizeText(title, 100) ||
    sanitizeText(file.name.replace(/\.[^.]+$/, ""), 80) ||
    "Uploaded School Paper";
  const cleanSchool = sanitizeText(schoolName, 80) || "My School";
  const paperId = `school-${Date.now()}`;

  // Stage 1: Queued
  store.addCustomPaper({
    id: paperId,
    title: cleanTitle,
    schoolName: cleanSchool,
    subjectId,
    form,
    createdAt: new Date().toISOString(),
    status: "queued",
    mode: "auto",
    sourceFileName: file.name,
    processingNote:
      lang === "ms"
        ? "Menunggu dalam giliran pemprosesan AI..."
        : "Queued in AI pipeline (safe to browse other menus)...",
    imagePreview: previewImg,
    questions: [],
  });

  await new Promise((r) => setTimeout(r, 350));

  // Stage 2: In Process
  useExamkuStore.getState().updateCustomPaper(paperId, {
    status: "processing",
    processingNote:
      lang === "ms"
        ? `Sedang mengekstrak soalan daripada ${file.name}...`
        : `Extracting questions & diagrams from ${file.name}...`,
  });

  try {
    const fd = new FormData();
    fd.append("file", file);
    fd.append("subjectId", subjectId);
    fd.append("form", String(form));

    const resp = await fetch("/api/process-school-paper", {
      method: "POST",
      body: fd,
    });

    const data = (await resp.json()) as {
      ok?: boolean;
      engine?: string;
      detectedSubjectId?: string;
      detectedForm?: 4 | 5;
      questions?: CustomSchoolPaper["questions"];
      quota?: { used: number; limit: number; remaining: number };
      error?: string;
    };

    if (data.quota && onQuotaUpdate) {
      onQuotaUpdate({
        signedIn: true,
        used: data.quota.used,
        limit: data.quota.limit,
        remaining: data.quota.remaining,
        hasGeminiKey: true,
      });
    }

    if (!resp.ok || !data.ok || !data.questions?.length) {
      useExamkuStore.getState().updateCustomPaper(paperId, {
        status: "error",
        processingNote:
          data.error ??
          (lang === "ms"
            ? "Gagal mengekstrak soalan berformat daripada fail ini."
            : "Could not extract formatted questions from this file."),
      });
      toast.error(
        data.error ??
          (lang === "ms"
            ? "Pemprosesan dokumen gagal."
            : "Document processing failed.")
      );
      return;
    }

    let finalQuestions = data.questions;
    if (finalQuestions.some((q) => Boolean(q.diagramBox))) {
      useExamkuStore.getState().updateCustomPaper(paperId, {
        status: "processing",
        processingNote:
          lang === "ms"
            ? "Memotong rajah soalan daripada kertas peperiksaan..."
            : "Cropping real diagrams from your exam paper...",
      });
      finalQuestions = await attachCroppedDiagrams(file, finalQuestions);
    }

    const readyNote =
      data.engine === "gemini_ml"
        ? lang === "ms"
          ? `Sedia • Diekstrak oleh Gemini AI (${finalQuestions.length} soalan)`
          : `Ready • Digitized by Gemini AI (${finalQuestions.length} questions)`
        : lang === "ms"
          ? `Sedia • Diekstrak oleh Enjin NLP/ML (${finalQuestions.length} soalan)`
          : `Ready • Digitized by Local ML/NLP (${finalQuestions.length} questions)`;

    const detectedSubject =
      subjectId === "others" || (subjectId !== "sejarah" && !["biology", "chemistry", "physics", "matematik", "addmaths"].includes(subjectId))
        ? subjectId
        : data.detectedSubjectId || subjectId;
    const detectedForm = form === 0 ? 0 : data.detectedForm || form;

    useExamkuStore.getState().updateCustomPaper(paperId, {
      status: "ready",
      subjectId: detectedSubject,
      form: detectedForm,
      questions: finalQuestions,
      processingNote: readyNote,
    });

    // Save to Neon Postgres (up to 20 papers)
    fetch("/api/school-papers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: paperId,
        title: cleanTitle,
        schoolName: cleanSchool,
        subjectId: detectedSubject,
        form: detectedForm,
        mode: "auto",
        sourceFileName: file.name,
        processingNote: readyNote,
        questions: finalQuestions,
      }),
    }).catch(() => {});

    toast.success(
      lang === "ms"
        ? `"${cleanTitle}" sedia dijawab (${finalQuestions.length} soalan)!`
        : `"${cleanTitle}" is ready (${finalQuestions.length} questions)!`
    );
  } catch {
    useExamkuStore.getState().updateCustomPaper(paperId, {
      status: "error",
      processingNote:
        lang === "ms"
          ? "Ralat rangkaian semasa memproses fail."
          : "Network error while processing file.",
    });
    toast.error("Failed to process document.");
  }
}
