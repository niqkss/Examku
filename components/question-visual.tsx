"use client";

import { Loader2 } from "lucide-react";

import { SubjectAvatar, type AvatarExpression } from "@/components/subject-avatar";
import { selectTopicDiagram } from "@/components/svg-diagrams";
import type { Language } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type QuestionVisualProps = {
  questionId: string;
  subjectId: string;
  questionText?: string;
  diagramImage?: string;
  diagramLoading?: boolean;
  yearTag?: string;
  avatarState?: AvatarExpression;
  lang: Language;
};

const SUBJECT_LABEL_MAP: Record<string, { en: string; ms: string }> = {
  sejarah: { en: "History", ms: "Sejarah" },
  matematik: { en: "Mathematics", ms: "Matematik" },
  physics: { en: "Physics", ms: "Fizik" },
  chemistry: { en: "Chemistry", ms: "Kimia" },
  biology: { en: "Biology", ms: "Biologi" },
  addmaths: { en: "Addmaths", ms: "Mat. Tambahan" },
};

function getPromptMessage(state: AvatarExpression, lang: Language): string {
  if (state === "correct") {
    return lang === "ms"
      ? "Mantap! Jawapan anda tepat."
      : "Awesome! That answer is spot on.";
  }
  if (state === "wrong") {
    return lang === "ms"
      ? "Jangan putus asa — semak rajah & penerangan di bawah."
      : "Keep going — check the diagram & explanation below.";
  }
  if (state === "review") {
    return lang === "ms"
      ? "Soalan ulangan — teliti rajah sebelum menjawab."
      : "Review round — inspect the visual carefully.";
  }
  if (state === "ready") {
    return lang === "ms"
      ? "Sudah bersedia? Tekan Semak untuk sahkan jawapan!"
      : "Ready? Hit Check to verify your answer!";
  }
  return lang === "ms"
    ? "Teliti rajah di bawah & pilih jawapan terbaik."
    : "Study the diagram below & choose the best SPM answer.";
}

function SpecificQuestionDiagram({
  questionId,
  lang,
}: {
  questionId: string;
  lang: Language;
}) {
  if (questionId === "phy-2024-k1-4") {
    return (
      <div className="rounded-2xl border-2 border-sky-200 bg-sky-50/60 p-4 dark:border-slate-700 dark:bg-[#131f24]">
        <svg viewBox="0 0 460 110" className="mx-auto w-full max-w-md">
          <defs>
            <marker
              id="arrowRight"
              markerWidth="8"
              markerHeight="8"
              refX="6"
              refY="3"
              orient="auto"
            >
              <path d="M0,0 L6,3 L0,6 Z" fill="#0284c7" />
            </marker>
          </defs>
          <text
            x="230"
            y="16"
            textAnchor="middle"
            className="fill-sky-700 text-[11px] font-bold"
          >
            {lang === "ms" ? "Arah gerakan → (50 Hz)" : "Direction of motion → (50 Hz)"}
          </text>
          <line
            x1="160"
            y1="26"
            x2="300"
            y2="26"
            stroke="#0284c7"
            strokeWidth="2.5"
            markerEnd="url(#arrowRight)"
          />
          <rect
            x="25"
            y="42"
            width="410"
            height="34"
            rx="4"
            fill="#ffffff"
            stroke="#334155"
            strokeWidth="2"
          />
          {[35, 145, 235, 310, 368, 420].map((cx, i) => (
            <g key={cx}>
              <circle cx={cx} cy="59" r="4" fill="#0f172a" />
              {i < 5 && (
                <line
                  x1={cx}
                  y1="42"
                  x2={cx}
                  y2="76"
                  stroke="#cbd5e1"
                  strokeDasharray="2 2"
                />
              )}
            </g>
          ))}
          <text x="90" y="96" textAnchor="middle" className="fill-slate-700 text-[11px] font-bold">
            3.0 cm
          </text>
          <text x="190" y="96" textAnchor="middle" className="fill-slate-700 text-[11px] font-bold">
            2.5 cm
          </text>
          <text x="272" y="96" textAnchor="middle" className="fill-slate-700 text-[11px] font-bold">
            2.0 cm
          </text>
          <text x="339" y="96" textAnchor="middle" className="fill-slate-700 text-[11px] font-bold">
            1.5 cm
          </text>
          <text x="394" y="96" textAnchor="middle" className="fill-slate-700 text-[11px] font-bold">
            1.0 cm
          </text>
        </svg>
      </div>
    );
  }

  if (questionId === "phy-2024-k1-8") {
    return (
      <div className="rounded-2xl border-2 border-indigo-200 bg-indigo-50/50 p-4 dark:border-slate-700 dark:bg-[#131f24]">
        <svg viewBox="0 0 360 150" className="mx-auto w-full max-w-sm">
          <circle
            cx="180"
            cy="75"
            r="38"
            fill="none"
            stroke="#6366f1"
            strokeDasharray="4 4"
            strokeWidth="1.5"
          />
          <circle
            cx="180"
            cy="75"
            r="64"
            fill="none"
            stroke="#818cf8"
            strokeDasharray="4 4"
            strokeWidth="1.5"
          />
          <circle cx="180" cy="75" r="18" fill="#10b981" stroke="#065f46" strokeWidth="2" />
          <text x="180" y="79" textAnchor="middle" className="fill-white text-[11px] font-extrabold">
            X (Earth)
          </text>
          <circle cx="218" cy="75" r="7" fill="#f59e0b" stroke="#92400e" strokeWidth="1.5" />
          <text x="231" y="79" className="fill-amber-700 text-[11px] font-extrabold">
            Y
          </text>
          <circle cx="180" cy="11" r="7" fill="#ef4444" stroke="#991b1b" strokeWidth="1.5" />
          <text x="193" y="15" className="fill-rose-700 text-[11px] font-extrabold">
            Z
          </text>
        </svg>
      </div>
    );
  }

  if (questionId === "phy-2024-k1-21") {
    return (
      <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50/50 p-4 dark:border-slate-700 dark:bg-[#131f24]">
        <svg viewBox="0 0 340 140" className="mx-auto w-full max-w-sm">
          <polygon points="40,120 290,120 40,30" fill="#d1fae5" stroke="#059669" strokeWidth="2.5" />
          <g transform="translate(135, 55) rotate(20)">
            <rect x="0" y="-22" width="44" height="24" rx="4" fill="#3b82f6" stroke="#1e3a8a" strokeWidth="2" />
            <text x="22" y="-7" textAnchor="middle" className="fill-white text-[9px] font-bold">
              W=50N
            </text>
          </g>
          <line x1="138" y1="48" x2="105" y2="36" stroke="#dc2626" strokeWidth="2.5" />
          <text x="95" y="32" className="fill-rose-600 text-[11px] font-extrabold">
            Ff = ?
          </text>
          <text x="242" y="114" className="fill-emerald-800 text-[11px] font-bold">
            30°
          </text>
        </svg>
      </div>
    );
  }

  if (questionId === "phy-2024-k1-28" || questionId === "phy-2024-k1-31") {
    const isQ28 = questionId === "phy-2024-k1-28";
    return (
      <div className="rounded-2xl border-2 border-amber-200 bg-amber-50/50 p-4 dark:border-slate-700 dark:bg-[#131f24]">
        <svg viewBox="0 0 340 130" className="mx-auto w-full max-w-sm">
          <rect
            x="60"
            y="25"
            width="220"
            height="80"
            rx="6"
            fill="none"
            stroke="#334155"
            strokeWidth="2.5"
          />
          <rect x="145" y="15" width="50" height="20" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
          <text x="170" y="29" textAnchor="middle" className="fill-amber-900 text-[11px] font-extrabold">
            {isQ28 ? "ε = 4.5 V" : "12 V"}
          </text>
          <rect x="135" y="95" width="70" height="20" rx="3" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
          <text x="170" y="109" textAnchor="middle" className="fill-sky-900 text-[11px] font-extrabold">
            {isQ28 ? "R = 8 Ω" : "6 Ω (+ Closed Sw)"}
          </text>
          <circle cx="280" cy="65" r="14" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
          <text x="280" y="69" textAnchor="middle" className="fill-slate-900 text-[11px] font-extrabold">
            {isQ28 ? "0.5A" : "A"}
          </text>
        </svg>
      </div>
    );
  }

  if (questionId === "phy-2024-k1-36") {
    return (
      <div className="rounded-2xl border-2 border-purple-200 bg-purple-50/50 p-4 dark:border-slate-700 dark:bg-[#131f24]">
        <svg viewBox="0 0 340 140" className="mx-auto w-full max-w-sm">
          <line x1="50" y1="15" x2="50" y2="115" stroke="#334155" strokeWidth="2" />
          <line x1="50" y1="115" x2="310" y2="115" stroke="#334155" strokeWidth="2" />
          <path d="M50,22 Q125,75 300,110" fill="none" stroke="#7c3aed" strokeWidth="3" />
          <circle cx="50" cy="22" r="4" fill="#7c3aed" />
          <circle cx="130" cy="68" r="4" fill="#ef4444" />
          <line x1="50" y1="68" x2="130" y2="68" stroke="#94a3b8" strokeDasharray="3 3" />
          <line x1="130" y1="68" x2="130" y2="115" stroke="#94a3b8" strokeDasharray="3 3" />
          <text x="42" y="25" textAnchor="end" className="fill-slate-700 text-[10px] font-bold">
            2000
          </text>
          <text x="42" y="71" textAnchor="end" className="fill-rose-600 text-[10px] font-extrabold">
            1000
          </text>
          <text x="130" y="128" textAnchor="middle" className="fill-slate-700 text-[10px] font-bold">
            8 days
          </text>
          <text x="210" y="128" textAnchor="middle" className="fill-slate-700 text-[10px] font-bold">
            16 days
          </text>
        </svg>
      </div>
    );
  }

  return null;
}

export const QuestionVisual = ({
  questionId,
  subjectId,
  questionText = "",
  diagramImage,
  diagramLoading = false,
  yearTag,
  avatarState = "thinking",
  lang,
}: QuestionVisualProps) => {
  const specific = SpecificQuestionDiagram({ questionId, lang });
  const isSchoolPaper =
    yearTag === "My School" ||
    questionId.startsWith("school-") ||
    questionId.startsWith("ml-");
  const topicDiagram =
    specific || isSchoolPaper ? null : selectTopicDiagram(subjectId, questionText);
  const subjectLabel = SUBJECT_LABEL_MAP[subjectId]?.[lang] ?? "SPM";

  return (
    <div className="mb-4 space-y-3">
      {/* Subject-Themed SVG Badge + Dynamic State Speech Bubble */}
      <div className="flex items-center gap-3 rounded-2xl border-2 border-slate-100 bg-slate-50/80 p-2.5 dark:border-slate-700 dark:bg-[#131f24]">
        <SubjectAvatar subjectId={subjectId} state={avatarState} size={56} />
        <div className="flex-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-neutral-700 shadow-sm dark:border-slate-600 dark:bg-[#1c2d35] dark:text-slate-100">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-emerald-600 dark:text-emerald-400">
              {subjectLabel}
            </span>
            {yearTag && (
              <span className="text-slate-400 dark:text-slate-400">• {yearTag}</span>
            )}
          </div>
          <p className="mt-0.5 font-semibold text-neutral-600 dark:text-slate-200">
            {getPromptMessage(avatarState, lang)}
          </p>
        </div>
      </div>

      {/* Clean Visual Diagram Area on Every Question Card */}
      {diagramImage ? (
        <div className="rounded-2xl border-2 border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-[#131f24]">
          <div className="mb-1.5 flex items-center justify-between px-1">
            <span className="text-[11px] font-extrabold uppercase tracking-wide text-slate-600 dark:text-slate-300">
              {lang === "ms" ? "Rajah Kertas Peperiksaan" : "Exam Paper Diagram"}
            </span>
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
              {lang === "ms" ? "Rajah Asal" : "Original Scan"}
            </span>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={diagramImage}
            alt={lang === "ms" ? "Rajah soalan peperiksaan" : "Exam question diagram"}
            className="mx-auto max-h-72 w-auto rounded-xl object-contain"
          />
        </div>
      ) : diagramLoading ? (
        <div className="rounded-2xl border-2 border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-[#131f24]">
          <div className="mb-2 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wide text-sky-600 dark:text-sky-400">
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              {lang === "ms"
                ? "Memuatkan rajah asal kertas..."
                : "Loading original diagram..."}
            </span>
          </div>
          <div className="h-36 w-full animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800" />
        </div>
      ) : (
        specific ??
        (topicDiagram && (
          <div
            className={cn(
              "rounded-2xl border-2 p-3 dark:border-slate-700 dark:bg-[#131f24]",
              topicDiagram.accentClass
            )}
          >
            <div className="mb-1.5 flex items-center justify-between px-1">
              <span className="text-[11px] font-extrabold uppercase tracking-wide text-slate-600 dark:text-slate-300">
                {topicDiagram.title[lang]}
              </span>
              <span className="rounded-full bg-white/80 px-2 py-0.5 text-[10px] font-bold text-slate-500 dark:bg-slate-800 dark:text-slate-300">
                {lang === "ms" ? "Rajah Konsep" : "Concept Visual"}
              </span>
            </div>
            {topicDiagram.render(lang)}
          </div>
        ))
      )}
    </div>
  );
};
