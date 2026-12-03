import { inflateRawSync, inflateSync } from "node:zlib";
import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";

import {
  consumeUserDailyAiQuota,
  DAILY_AI_SCAN_LIMIT,
  getUserDailyAiQuota,
} from "@/lib/ai-quota";
import {
  MAX_TEXT_LENGTH,
  parseExamTextToQuestions,
  sanitizeText,
  type ParsedSchoolQuestion,
} from "@/lib/security";

export const runtime = "nodejs";

function decodeXmlEntities(str: string): string {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, h) =>
      String.fromCharCode(parseInt(h, 16))
    );
}

/**
 * Extracts plain text paragraphs from a .docx (Office Open XML ZIP) buffer
 * without requiring external dependencies.
 */
function extractDocxText(buffer: Buffer): string {
  // Locate End of Central Directory (PK\x05\x06)
  let eocdOffset = -1;
  for (let i = buffer.length - 22; i >= Math.max(0, buffer.length - 65_557); i--) {
    if (
      buffer[i] === 0x50 &&
      buffer[i + 1] === 0x4b &&
      buffer[i + 2] === 0x05 &&
      buffer[i + 3] === 0x06
    ) {
      eocdOffset = i;
      break;
    }
  }
  if (eocdOffset === -1) {
    throw new Error("Invalid DOCX archive.");
  }

  const cdOffset = buffer.readUInt32LE(eocdOffset + 16);
  const totalEntries = buffer.readUInt16LE(eocdOffset + 10);
  let ptr = cdOffset;

  for (let idx = 0; idx < totalEntries && ptr + 46 <= buffer.length; idx++) {
    if (
      buffer[ptr] !== 0x50 ||
      buffer[ptr + 1] !== 0x4b ||
      buffer[ptr + 2] !== 0x01 ||
      buffer[ptr + 3] !== 0x02
    ) {
      break;
    }

    const compressionMethod = buffer.readUInt16LE(ptr + 10);
    const compressedSize = buffer.readUInt32LE(ptr + 20);
    const fileNameLen = buffer.readUInt16LE(ptr + 28);
    const extraLen = buffer.readUInt16LE(ptr + 30);
    const commentLen = buffer.readUInt16LE(ptr + 32);
    const localHeaderOffset = buffer.readUInt32LE(ptr + 42);
    const fileName = buffer
      .subarray(ptr + 46, ptr + 46 + fileNameLen)
      .toString("utf8");

    if (fileName === "word/document.xml") {
      const lfhFileNameLen = buffer.readUInt16LE(localHeaderOffset + 26);
      const lfhExtraLen = buffer.readUInt16LE(localHeaderOffset + 28);
      const dataStart = localHeaderOffset + 30 + lfhFileNameLen + lfhExtraLen;
      const compressedData = buffer.subarray(dataStart, dataStart + compressedSize);

      const xmlBuffer =
        compressionMethod === 0
          ? compressedData
          : compressionMethod === 8
            ? inflateRawSync(compressedData)
            : Buffer.alloc(0);

      const xml = xmlBuffer.toString("utf8");
      const withNewlines = xml
        .replace(/<\/w:p>/g, "\n")
        .replace(/<w:br[^>]*\/>/g, "\n")
        .replace(/<w:tab[^>]*\/>/g, " ")
        .replace(/<[^>]+>/g, "");
      return decodeXmlEntities(withNewlines);
    }

    ptr += 46 + fileNameLen + extraLen + commentLen;
  }

  return "";
}

function decodePdfLiteralString(raw: string): string {
  return raw
    .replace(/\\n/g, "\n")
    .replace(/\\r/g, " ")
    .replace(/\\t/g, " ")
    .replace(/\\\(/g, "(")
    .replace(/\\\)/g, ")")
    .replace(/\\([0-7]{1,3})/g, (_, oct: string) =>
      String.fromCharCode(parseInt(oct, 8))
    )
    .replace(/\\\\/g, "\\");
}

function hasMeaningfulPdfText(text: string): boolean {
  const nonWatermarkLines = text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(
      (line) =>
        line.length > 0 &&
        !/^join\s+spm/i.test(line) &&
        !/t\.me\//i.test(line) &&
        !/https?:\/\//i.test(line) &&
        !/spmpaper/i.test(line)
    );

  const remaining = nonWatermarkLines.join(" ").trim();
  return (
    remaining.length >= 120 ||
    nonWatermarkLines.some((l) => l.length >= 20 && /\d/.test(l))
  );
}

/**
 * Extracts embedded text operators (Tj / TJ) from PDF content streams locally.
 */
function extractPdfTextLocally(buffer: Buffer): string {
  const latin = buffer.toString("latin1");
  const chunks: string[] = [];

  const streamRegex = /stream\r?\n([\s\S]*?)\r?\nendstream/g;
  let match: RegExpExecArray | null;
  while ((match = streamRegex.exec(latin)) !== null) {
    const startByte = match.index + match[0].indexOf(match[1]);
    const rawSlice = buffer.subarray(startByte, startByte + match[1].length);

    let decoded = "";
    try {
      decoded = inflateSync(rawSlice).toString("latin1");
    } catch {
      decoded = rawSlice.toString("latin1");
    }

    if (!decoded.includes("Tj") && !decoded.includes("TJ")) continue;

    // Extract single Tj strings: (...) Tj
    const tjRegex = /\(([^()\\]*(?:\\.[^()\\]*)*)\)\s*Tj/g;
    let tj: RegExpExecArray | null;
    while ((tj = tjRegex.exec(decoded)) !== null) {
      chunks.push(decodePdfLiteralString(tj[1]));
    }

    // Extract TJ arrays: [(...) -20 (...)] TJ
    const tjArrRegex = /\[([^\]]+)\]\s*TJ/g;
    let tja: RegExpExecArray | null;
    while ((tja = tjArrRegex.exec(decoded)) !== null) {
      const innerStrRegex = /\(([^()\\]*(?:\\.[^()\\]*)*)\)/g;
      let inner: RegExpExecArray | null;
      const lineParts: string[] = [];
      while ((inner = innerStrRegex.exec(tja[1])) !== null) {
        lineParts.push(decodePdfLiteralString(inner[1]));
      }
      if (lineParts.length > 0) chunks.push(lineParts.join(""));
    }
    chunks.push("\n");
  }

  return chunks
    .join(" ")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function classifySubjectFromText(
  text: string,
  fallback: string,
  fileName = ""
): string {
  const combined = `${fileName} ${text.slice(0, 2000)}`.toLowerCase();
  const lower = text.toLowerCase();

  // 1. Official SPM paper codes & explicit subject titles (highest confidence)
  if (/\b4551\b|\bbiologi\b|\bbiology\b/i.test(combined)) return "biology";
  if (/\b4541\b|\bkimia\b|\bchemistry\b/i.test(combined)) return "chemistry";
  if (/\b4531\b|\bfizik\b|\bphysics\b/i.test(combined)) return "physics";
  if (/\b3472\b|\badd\s*maths?\b|\bmatematik tambahan\b/i.test(combined)) return "addmaths";
  if (/\b1449\b|\bmatematik\b|\bmathematics\b/i.test(combined)) return "matematik";
  if (/\b1249\b|\bsejarah\b|\bhistory\b/i.test(combined)) return "sejarah";

  // 2. Word-bounded keyword frequency across the paper
  const scores: Record<string, number> = {
    sejarah: (
      lower.match(
        /\b(melaka|merdeka|malayan union|perlembagaan|kesultanan|sejarah|nasionalisme|komunis|british|darurat)\b/g
      ) ?? []
    ).length,
    biology: (
      lower.match(
        /\b(sel|mitokondria|ribosom|lisosom|sentriol|cell|osmosis|enzim|enzyme|dna|jantung|heart|alveolus|nefron|fotosintesis|photosynthesis|stoma|tumbuhan|embrio|bakteria|bacteria|rhizobium|eudikot|xilem|floem)\b/g
      ) ?? []
    ).length,
    chemistry: (
      lower.match(
        /\b(mol|molar|atom|ion|ikatan|kation|anion|asid|alkali|elektrolisis|polimer|ester|hidrokarbon|alkana|alkena|isotop|jadual berkala)\b/g
      ) ?? []
    ).length,
    physics: (
      lower.match(
        /\b(halaju|velocity|pecutan|acceleration|newton|momentum|gelombang|wave|litar|circuit|biasan|refraction|voltan|rintangan|ohm|magnet)\b/g
      ) ?? []
    ).length,
    addmaths: (
      lower.match(
        /\b(dy\/dx|kamiran|integral|logaritma|vektor|vector|fungsi gubahan|pembezaan|differentiation|radian|janjang)\b/g
      ) ?? []
    ).length,
    matematik: (
      lower.match(
        /\b(matriks|matrix|ketaksamaan|kebarangkalian|probability|varians|sisihan piawai|perimeter|trigonometri|poligon)\b/g
      ) ?? []
    ).length,
  };

  let best = fallback;
  let bestScore = 0;
  for (const [subj, score] of Object.entries(scores)) {
    if (score > bestScore) {
      bestScore = score;
      best = subj;
    }
  }
  return bestScore >= 2 ? best : fallback;
}

/**
 * Fallback heuristic parser when numbered text has unstructured paragraphs
 * or inline A/B/C/D options on the same line.
 */
function smartParseQuestions(rawText: string): ParsedSchoolQuestion[] {
  // Normalize inline options like "? A Kurang..." or "A. foo B. bar" onto separate lines
  const lines = rawText
    .replace(/\?\s+(A)\s+([A-Za-z])/g, "?\n$1. $2")
    .replace(/\s+([A-D][\.\)])\s+/g, "\n$1 ")
    .replace(/\s+(Answer|Jawapan)\s*:/gi, "\n$1:")
    .replace(/\s+(Explanation|Tip|Nota)\s*:/gi, "\n$1:")
    .split(/\r?\n/);

  // Promote unpunctuated "A <text>" to "A. <text>" when "B <text>" appears within 1–3 lines (bilingual SPM layout)
  for (let i = 0; i < lines.length - 1; i++) {
    const cur = lines[i].trim();
    if (!/^A\s+\S+/.test(cur)) continue;
    const lookahead = lines.slice(i + 1, i + 4).map((l) => l.trim());
    if (lookahead.some((l) => /^B[\.\)]?\s+\S+/.test(l))) {
      lines[i] = cur.replace(/^A\s+/, "A. ");
    }
  }

  const parsed = parseExamTextToQuestions(lines.join("\n"));
  if (parsed.length > 0) return parsed;

  // OCR fallback: if scanned paper OCR dropped question numbers, extract real "?" question sentences
  const cleanLines = lines
    .map((l) => l.trim())
    .filter(
      (l) =>
        l.length > 0 &&
        !/^SULIT\b/i.test(l) &&
        !/^\d{4}\/\d+$/i.test(l) &&
        !/^\[Lihat halaman sebelah/i.test(l)
    );

  const fallbackQuestions: ParsedSchoolQuestion[] = [];
  let buffer: string[] = [];

  for (const line of cleanLines) {
    buffer.push(line);
    if (line.endsWith("?") && buffer.join(" ").length >= 25) {
      const qText = buffer.slice(-4).join(" ").trim();
      const lowercaseWords = qText.match(/\b[a-z]{3,}\b/g) ?? [];
      if (lowercaseWords.length >= 4) {
        fallbackQuestions.push({
          id: `ocr-q-${fallbackQuestions.length + 1}-${Date.now()}`,
          question: qText,
          options: [
            { label: "A", text: "Option A / Pilihan A", correct: true },
            { label: "B", text: "Option B / Pilihan B", correct: false },
            { label: "C", text: "Option C / Pilihan C", correct: false },
            { label: "D", text: "Option D / Pilihan D", correct: false },
          ],
          explanation:
            "Digitized via offline OCR. Review the scanned paper for diagram/answer details.",
        });
      }
      buffer = [];
      if (fallbackQuestions.length >= 40) break;
    }
  }

  return fallbackQuestions;
}

async function processWithGemini(params: {
  base64: string;
  mimeType: string;
  subjectHint: string;
  formHint: number;
}) {
  const geminiKey = process.env.GEMINI_API_KEY;
  if (!geminiKey) return null;

  const prompt = [
    "You are an SPM & University exam paper digitizer AI.",
    `Subject hint: ${params.subjectHint}, Form hint: ${params.formHint}.`,
    "Extract up to 25 clear questions from the provided exam document/image into clean multiple-choice quiz JSON.",
    "MANDATORY FIELDS FOR EVERY QUESTION: Always include BOTH \"pageNumber\" (1-based PDF page number, or 1 for an image) AND \"diagramBox\" on EVERY question object (never omit these keys!).",
    "Whenever a question has a diagram, illustration, graph, table, or boxed statement (e.g. mentions 'Rajah', 'Diagram', 'Figure', 'Table', 'Jadual', 'Graph', 'Graf', or 'Maklumat berikut'), set \"diagramBox\" to [ymin, xmin, ymax, xmax] (normalized integers 0 to 1000) tightly bounding ONLY the visual figure/table/box (exclude question text and A/B/C/D options). Only set \"diagramBox\": null if the question has no visual/box at all.",
    "Keep each explanation concise (1-2 sentences) so the JSON never truncates.",
    "If a question is structured/subjective without A/B/C/D choices, create 1 accurate answer option (correct: true) and 3 plausible distractors (correct: false).",
    'Respond strictly as valid JSON matching: {"detectedSubjectId": "sejarah|biology|chemistry|physics|matematik|addmaths|others", "detectedForm": 0|4|5, "questions": [{"question": "...", "pageNumber": 2, "diagramBox": [120, 200, 480, 800], "options": [{"label": "A", "text": "...", "correct": true}, {"label": "B", "text": "...", "correct": false}, {"label": "C", "text": "...", "correct": false}, {"label": "D", "text": "...", "correct": false}], "explanation": "..."}]}',
  ].join("\n");

  const resp = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(geminiKey)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              { text: prompt },
              { inlineData: { mimeType: params.mimeType, data: params.base64 } },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.1,
          maxOutputTokens: 8192,
          responseMimeType: "application/json",
          responseSchema: {
            type: "OBJECT",
            required: ["detectedSubjectId", "detectedForm", "questions"],
            properties: {
              detectedSubjectId: { type: "STRING" },
              detectedForm: { type: "INTEGER" },
              questions: {
                type: "ARRAY",
                items: {
                  type: "OBJECT",
                  required: [
                    "question",
                    "pageNumber",
                    "diagramBox",
                    "options",
                    "explanation",
                  ],
                  properties: {
                    question: { type: "STRING" },
                    pageNumber: { type: "INTEGER" },
                    diagramBox: {
                      type: "ARRAY",
                      nullable: true,
                      items: { type: "INTEGER" },
                    },
                    options: {
                      type: "ARRAY",
                      items: {
                        type: "OBJECT",
                        required: ["label", "text", "correct"],
                        properties: {
                          label: { type: "STRING" },
                          text: { type: "STRING" },
                          correct: { type: "BOOLEAN" },
                        },
                      },
                    },
                    explanation: { type: "STRING" },
                  },
                },
              },
            },
          },
        },
      }),
    }
  );

  if (!resp.ok) return null;
  const json = (await resp.json()) as {
    candidates?: { content?: { parts?: { text?: string }[] } }[];
  };
  const raw = json.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!raw) return null;

  const parsed = JSON.parse(raw) as {
    detectedSubjectId?: string;
    detectedForm?: 4 | 5;
    questions?: {
      question: string;
      pageNumber?: number;
      diagramBox?: number[] | null;
      options: { label: string; text: string; correct: boolean }[];
      explanation?: string;
    }[];
  };

  if (!Array.isArray(parsed.questions) || parsed.questions.length === 0) {
    return null;
  }

  const questions: ParsedSchoolQuestion[] = parsed.questions.map((q, idx) => {
    const validBox =
      Array.isArray(q.diagramBox) &&
      q.diagramBox.length === 4 &&
      q.diagramBox.every((n) => typeof n === "number" && n >= 0 && n <= 1000) &&
      q.diagramBox[2] > q.diagramBox[0] &&
      q.diagramBox[3] > q.diagramBox[1]
        ? (q.diagramBox as [number, number, number, number])
        : undefined;

    return {
      id: `ml-q-${idx + 1}-${Date.now()}`,
      question: sanitizeText(q.question, 1200),
      pageNumber:
        typeof q.pageNumber === "number" && q.pageNumber >= 1
          ? Math.floor(q.pageNumber)
          : undefined,
      diagramBox: validBox,
      options: (q.options ?? []).slice(0, 4).map((o, oIdx) => ({
        label: sanitizeText(o.label || String.fromCharCode(65 + oIdx), 2),
        text: sanitizeText(o.text, 500),
        correct: Boolean(o.correct),
      })),
      explanation: sanitizeText(
        q.explanation ?? "Digitized via Examku ML pipeline.",
        1000
      ),
    };
  });

  return {
    detectedSubjectId: parsed.detectedSubjectId,
    detectedForm: parsed.detectedForm,
    questions,
  };
}

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("file");
    const subjectHint = String(formData.get("subjectId") ?? "sejarah");
    const rawForm = Number(formData.get("form") ?? 5);
    const formHint = rawForm === 4 ? 4 : rawForm === 0 ? 0 : 5;

    if (!(file instanceof File)) {
      return NextResponse.json(
        { ok: false, error: "No document or image file uploaded." },
        { status: 400 }
      );
    }

    const lowerName = file.name.toLowerCase();
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const isPdf = lowerName.endsWith(".pdf") || file.type === "application/pdf";
    const isDocx =
      lowerName.endsWith(".docx") ||
      file.type ===
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
    const isImage = file.type.startsWith("image/");

    const isCustomSubject =
      subjectHint === "others" ||
      !["sejarah", "biology", "chemistry", "physics", "matematik", "addmaths"].includes(
        subjectHint
      );
    let extractedText = "";
    if (isDocx) {
      extractedText = extractDocxText(buffer);
    } else if (isPdf) {
      extractedText = extractPdfTextLocally(buffer);
    } else if (!isImage) {
      extractedText = buffer.toString("utf8");
    }

    const sanitized = sanitizeText(extractedText, MAX_TEXT_LENGTH);
    const hasLocalPdfText = isPdf && Boolean(sanitized) && hasMeaningfulPdfText(sanitized);

    if (isDocx || (!isPdf && !isImage) || hasLocalPdfText) {
      if (!sanitized) {
        return NextResponse.json(
          { ok: false, error: "Could not extract readable text from this document." },
          { status: 422 }
        );
      }

      const localQuestions = smartParseQuestions(sanitized);
      if (localQuestions.length > 0) {
        return NextResponse.json({
          ok: true,
          engine: "local_ml_nlp",
          detectedSubjectId: isCustomSubject
            ? subjectHint
            : classifySubjectFromText(sanitized, subjectHint, file.name),
          detectedForm: formHint,
          extractedText: sanitized,
          questions: localQuestions,
        });
      }

      if (!isPdf) {
        return NextResponse.json(
          {
            ok: false,
            extractedText: sanitized,
            error:
              "Document text extracted, but no numbered questions (e.g. '1. Question...') were detected. Loaded into Manual Document so you can adjust the format.",
          },
          { status: 422 }
        );
      }
    }

    // 2. Scanned PDF or Image -> requires Clerk Login + Daily 3-scan limit + Gemini AI Vision
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json(
        {
          ok: false,
          requireAuth: true,
          error: `Please sign in to scan PDF or photo exam papers with AI (${DAILY_AI_SCAN_LIMIT} free scans/day).`,
        },
        { status: 401 }
      );
    }

    const quota = await getUserDailyAiQuota(userId);
    if (quota.remaining <= 0) {
      return NextResponse.json(
        {
          ok: false,
          limitReached: true,
          quota,
          error: `Daily AI scan limit reached (${quota.limit}/${quota.limit} used today). Try again tomorrow or use Manual Document / .txt / .docx.`,
        },
        { status: 429 }
      );
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "GEMINI_API_KEY is not configured in .env.local. Add your Gemini API key for AI PDF/photo scanning, or use Manual Document / .txt / .docx.",
        },
        { status: 422 }
      );
    }

    const mlResult = await processWithGemini({
      base64: buffer.toString("base64"),
      mimeType: isPdf ? "application/pdf" : file.type,
      subjectHint,
      formHint,
    }).catch(() => null);

    if (!mlResult || mlResult.questions.length === 0) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "AI could not detect clear exam questions in this file. Try a clearer scan or paste questions into Manual Document.",
        },
        { status: 422 }
      );
    }

    const updatedQuota = await consumeUserDailyAiQuota(userId);
    return NextResponse.json({
      ok: true,
      engine: "gemini_ml",
      detectedSubjectId: isCustomSubject
        ? subjectHint
        : mlResult.detectedSubjectId || subjectHint,
      detectedForm: formHint === 0 ? 0 : mlResult.detectedForm || formHint,
      questions: mlResult.questions,
      quota: updatedQuota,
    });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        error:
          err instanceof Error
            ? err.message
            : "Failed to process uploaded school paper.",
      },
      { status: 500 }
    );
  }
}
