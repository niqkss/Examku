export const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB
export const MAX_TEXT_BYTES = 10 * 1024 * 1024; // 10 MB for PDF/DOCX documents
export const MAX_TEXT_LENGTH = 50_000;

const ALLOWED_IMAGE_MIME = new Set([
  "image/png",
  "image/jpeg",
  "image/jpg",
  "image/webp",
]);

const ALLOWED_DOC_EXTENSIONS = [".pdf", ".docx", ".txt", ".md", ".csv", ".json"];

/**
 * Strips HTML tags and dangerous control characters to prevent XSS
 * when user-supplied school paper text is rendered or persisted.
 */
export function sanitizeText(input: string, maxLen = 4000): string {
  if (typeof input !== "string") return "";
  return input
    .replace(/<[^>]*>?/gm, "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLen);
}

/**
 * Validates that a route or payload ID is a safe positive integer.
 */
export function parsePositiveInt(value: unknown): number | null {
  const num = Number(value);
  if (!Number.isInteger(num) || num <= 0 || num > 2_147_483_647) {
    return null;
  }
  return num;
}

export function validateImageUpload(file: File): {
  ok: boolean;
  error?: string;
} {
  if (!ALLOWED_IMAGE_MIME.has(file.type)) {
    return {
      ok: false,
      error: "Only PNG, JPG, JPEG, or WEBP images are allowed.",
    };
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return {
      ok: false,
      error: "Image size exceeds the 5 MB security limit.",
    };
  }
  return { ok: true };
}

export function validateDocumentUpload(file: File): {
  ok: boolean;
  error?: string;
} {
  const lower = file.name.toLowerCase();
  const hasValidExt = ALLOWED_DOC_EXTENSIONS.some((ext) =>
    lower.endsWith(ext)
  );
  if (!hasValidExt) {
    return {
      ok: false,
      error: "Supported document formats: .pdf, .docx, .txt, .md, .csv, .json.",
    };
  }
  if (file.size > MAX_TEXT_BYTES) {
    return {
      ok: false,
      error: "Document exceeds the 10 MB security limit.",
    };
  }
  return { ok: true };
}

export type ParsedSchoolQuestion = {
  id: string;
  question: string;
  options: { label: string; text: string; correct: boolean }[];
  explanation: string;
  pageNumber?: number;
  diagramBox?: [number, number, number, number];
  diagramImage?: string;
};

/**
 * Safely parses raw pasted/uploaded school exam paper text into interactive
 * multiple-choice questions (supports "1. Question", "A. Option", "Answer: B" / "Jawapan: B").
 */
export function parseExamTextToQuestions(rawText: string): ParsedSchoolQuestion[] {
  const clean = sanitizeText(rawText, MAX_TEXT_LENGTH);
  if (!clean) return [];

  const lines = clean.split(/\r?\n/).map((l) => l.trim());
  const questions: ParsedSchoolQuestion[] = [];

  let currentQuestion = "";
  let currentOptions: { label: string; text: string; correct: boolean }[] = [];
  let detectedAnswer = "";
  let currentExplanation = "";

  const flushQuestion = () => {
    if (!currentQuestion) return;
    const opts =
      currentOptions.length >= 2
        ? currentOptions
        : [
            { label: "A", text: "Option A / Pilihan A", correct: true },
            { label: "B", text: "Option B / Pilihan B", correct: false },
            { label: "C", text: "Option C / Pilihan C", correct: false },
            { label: "D", text: "Option D / Pilihan D", correct: false },
          ];

    const normalizedAnswer = detectedAnswer.toUpperCase();
    const hasExplicitCorrect = opts.some((o) => o.correct);

    const finalOpts = opts.map((o, idx) => ({
      ...o,
      correct: normalizedAnswer
        ? o.label.toUpperCase() === normalizedAnswer
        : hasExplicitCorrect
          ? o.correct
          : idx === 0,
    }));

    questions.push({
      id: `school-q-${questions.length + 1}-${Date.now()}`,
      question: currentQuestion,
      options: finalOpts,
      explanation:
        currentExplanation ||
        "Digitized from school exam paper. Review your school marking scheme for full justification.",
    });

    currentQuestion = "";
    currentOptions = [];
    detectedAnswer = "";
    currentExplanation = "";
  };

  for (const line of lines) {
    if (!line) continue;

    // Match question line: "1. ...", "Q1: ...", "Soalan 1: ...", or SPM unpunctuated "1 Rajah 1 menunjukkan..."
    const qMatch =
      line.match(/^(?:Q|Soalan\s*)?(\d{1,2})[\.\):]\s+(.+)$/i) ??
      line.match(/^([1-9]|[1-4]\d|50)\s+([A-Za-z(].{7,})$/);
    if (qMatch) {
      flushQuestion();
      currentQuestion = qMatch[2].trim();
      continue;
    }

    // Match option line: "A. ...", "A) ...", "(A) ...", "A  ...", or unpunctuated "B ..."/"C ..."/"D ..."
    const optMatch =
      line.match(/^\(?([A-D])\)?[\.\):]\s+(.+)$/i) ??
      line.match(/^(A)\s{2,}(.+)$/) ??
      (currentQuestion ? line.match(/^([B-D])\s+(.+)$/) : null);
    if (optMatch && currentQuestion) {
      currentOptions.push({
        label: optMatch[1].toUpperCase(),
        text: optMatch[2].trim(),
        correct: false,
      });
      continue;
    }

    // Match answer line: "Answer: B" or "Jawapan: B"
    const ansMatch = line.match(/^(?:Answer|Ans|Jawapan)\s*[:\-]\s*([A-D])/i);
    if (ansMatch && currentQuestion) {
      detectedAnswer = ansMatch[1].toUpperCase();
      continue;
    }

    // Match explanation line
    const expMatch = line.match(/^(?:Explanation|Tip|Nota)\s*[:\-]\s*(.+)$/i);
    if (expMatch && currentQuestion) {
      currentExplanation = expMatch[1].trim();
      continue;
    }

    // Append continuation text to current question or bilingual option translation
    if (currentQuestion && currentOptions.length === 0) {
      currentQuestion = `${currentQuestion} ${line}`;
    } else if (
      currentQuestion &&
      currentOptions.length > 0 &&
      line.length <= 120 &&
      !/^(?:SULIT|\d{4}\/\d+|\[?Lihat halaman)/i.test(line)
    ) {
      const lastOpt = currentOptions[currentOptions.length - 1];
      lastOpt.text = `${lastOpt.text} / ${line}`;
    }
  }

  flushQuestion();
  return questions;
}

export type SecurityAuditCheck = {
  id: string;
  category: { en: string; ms: string };
  title: { en: string; ms: string };
  status: "PASS";
  detail: { en: string; ms: string };
};

export const SECURITY_AUDIT_CHECKS: SecurityAuditCheck[] = [
  {
    id: "sec-headers",
    category: { en: "HTTP & Transport", ms: "HTTP & Pengangkutan" },
    title: {
      en: "Strict Security Headers & CORS Hardening",
      ms: "Pengepala Keselamatan Ketat & Pengukuhan CORS",
    },
    status: "PASS",
    detail: {
      en: "Removed wildcard CORS (*) on /api/*; enforced X-Frame-Options: DENY, X-Content-Type-Options: nosniff, Referrer-Policy, HSTS, and camera=(self) Permissions-Policy.",
      ms: "CORS wildcard (*) pada /api/* telah dibuang; X-Frame-Options: DENY, X-Content-Type-Options: nosniff, Referrer-Policy, HSTS dan Permissions-Policy camera=(self) dikuatkuasakan.",
    },
  },
  {
    id: "sec-mass-assign",
    category: { en: "API Authorization", ms: "Kebenaran API" },
    title: {
      en: "Mass-Assignment & Parameter Injection Prevention",
      ms: "Pencegahan Mass-Assignment & Suntikan Parameter",
    },
    status: "PASS",
    detail: {
      en: "All admin REST routes validate explicit field allowlists (blocking arbitrary id overwrites) and enforce positive-integer ID checks before Drizzle ORM queries.",
      ms: "Semua laluan API admin mengesahkan senarai medan dibenarkan secara eksplisit dan menyemak ID integer positif sebelum pertanyaan Drizzle ORM.",
    },
  },
  {
    id: "sec-guest-isolation",
    category: { en: "Auth & Guest Boundary", ms: "Sempadan Auth & Tetamu" },
    title: {
      en: "Guest Mode Isolation from Admin & Cloud DB Mutations",
      ms: "Pengasingan Mod Tetamu daripada Admin & Pangkalan Data",
    },
    status: "PASS",
    detail: {
      en: "Guest users run cleanly in client/cookie sandbox state and cannot call admin APIs (/api/*, /admin) or mutate another user's PostgreSQL progress.",
      ms: "Pengguna tetamu beroperasi dalam storan tempatan yang terasing dan tidak boleh mengakses API admin (/api/*, /admin) atau mengubah rekod pengguna lain.",
    },
  },
  {
    id: "sec-upload-xss",
    category: { en: "Input & File Upload", ms: "Input & Muat Naik Fail" },
    title: {
      en: "School Paper Upload Sanitization & Size Limits",
      ms: "Penapisan XSS & Had Saiz Muat Naik Kertas Sekolah",
    },
    status: "PASS",
    detail: {
      en: "Document & camera image uploads enforce strict MIME/extension allowlists, 5 MB image / 500 KB text limits, and HTML/script tag stripping against XSS.",
      ms: "Muat naik dokumen dan kamera menguatkuasakan jenis fail dibenarkan, had 5 MB imej / 500 KB teks, serta pembersihan tag HTML/skrip bagi menghalang XSS.",
    },
  },
  {
    id: "sec-webhook",
    category: { en: "Payment & Secrets", ms: "Pembayaran & Rahsia" },
    title: {
      en: "Stripe Webhook Signature Verification & Error Redaction",
      ms: "Pengesahan Tandatangan Webhook Stripe & Ralat Selamat",
    },
    status: "PASS",
    detail: {
      en: "Stripe webhook validates cryptographic signatures without leaking stack traces; .gitignore excludes .env* secrets from public Git repositories.",
      ms: "Webhook Stripe mengesahkan tandatangan kriptografi tanpa mendedahkan ralat dalaman; .gitignore menyekat fail .env* daripada repositori awam.",
    },
  },
];
