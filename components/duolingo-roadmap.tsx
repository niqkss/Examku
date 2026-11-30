"use client";

import { useState } from "react";

import {
  ArrowLeft,
  BookOpen,
  Check,
  Crown,
  Eye,
  EyeOff,
  FastForward,
  PenTool,
  Star,
} from "lucide-react";

import { SpmQuizRunner, type QuizItem } from "@/components/spm-quiz-runner";
import { SubjectAvatar } from "@/components/subject-avatar";
import { Button } from "@/components/ui/button";
import { t, type LocalizedText } from "@/lib/i18n";
import type { Paper2SectionQuestion } from "@/lib/spm-physics-2024";
import { cn } from "@/lib/utils";
import { useExamkuStore } from "@/store/use-examku-store";

export type RoadmapNode = {
  id: string;
  label: LocalizedText;
  kind: "k1" | "k2" | "chapter" | "crown";
  questions: QuizItem[];
};

export type RoadmapSection = {
  id: string;
  title: LocalizedText;
  subtitle?: LocalizedText;
  chapterId?: string;
  form?: 4 | 5;
  nodes: RoadmapNode[];
  paper2Sections?: Paper2SectionQuestion[];
};

type DuolingoRoadmapProps = {
  headerTag: LocalizedText;
  subjectTitle: LocalizedText;
  subjectId: string;
  drillKind?: "prediction" | "mrsm" | "sbp" | "school";
  sections: RoadmapSection[];
  onBack: () => void;
};

type ActiveQuizSession = {
  node: RoadmapNode;
  section: RoadmapSection;
};

export const DuolingoRoadmap = ({
  headerTag,
  subjectTitle,
  subjectId,
  drillKind,
  sections,
  onBack,
}: DuolingoRoadmapProps) => {
  const { lang, completedLessonIds, drillAttempts } = useExamkuStore();
  const [activeSession, setActiveSession] = useState<ActiveQuizSession | null>(
    null
  );
  const [showGuidebook, setShowGuidebook] = useState(false);
  const [revealedK2, setRevealedK2] = useState<Record<string, boolean>>({});

  if (activeSession) {
    return (
      <SpmQuizRunner
        title={activeSession.node.label}
        subjectId={subjectId}
        chapterId={activeSession.section.chapterId}
        form={activeSession.section.form}
        lessonId={activeSession.node.id}
        drillKind={drillKind}
        questions={activeSession.node.questions}
        backHref="/learn"
        onFinishCustom={() => setActiveSession(null)}
      />
    );
  }

  const isNodeDone = (nodeId: string) =>
    completedLessonIds.includes(nodeId) || !!drillAttempts[nodeId];

  const allNodes = sections.flatMap((s) => s.nodes);
  const firstUnfinishedId =
    allNodes.find((n) => !isNodeDone(n.id))?.id ?? allNodes[0]?.id;

  const firstSection = sections[0];

  return (
    <div className="mx-auto max-w-[740px] px-4 pb-20">
      {/* Top Colored Duolingo Unit Banner */}
      <div className="sticky top-0 z-20 mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#1cb0f6] p-5 text-white shadow-md">
        <div className="space-y-1">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-white/90 hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            {t(headerTag, lang)} • {t(subjectTitle, lang)}
          </button>
          <h1 className="text-xl font-extrabold sm:text-2xl">
            {firstSection ? t(firstSection.title, lang) : t(subjectTitle, lang)}
          </h1>
        </div>

        <Button
          size="sm"
          variant="primaryOutline"
          onClick={() => setShowGuidebook((v) => !v)}
          className="border-sky-300 bg-white/15 text-white hover:bg-white/25"
        >
          <BookOpen className="mr-2 h-4 w-4" />
          {showGuidebook
            ? lang === "ms"
              ? "TUTUP PANDUAN"
              : "HIDE GUIDEBOOK"
            : lang === "ms"
              ? "BUKU PANDUAN & SKEMA"
              : "GUIDEBOOK & Q&A"}
        </Button>
      </div>

      {/* Expandable Guidebook / All Chapters Reference + K2 Skema */}
      {showGuidebook && (
        <div className="mb-8 space-y-4 rounded-2xl border-2 border-sky-200 bg-sky-50/50 p-5 dark:border-slate-700 dark:bg-[#1b2b34]">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-sky-700 dark:text-sky-400">
            {lang === "ms"
              ? "Buku Panduan & Skema Jawapan Semua Bahagian"
              : "Guidebook & Answer Reference"}
          </h2>

          {sections.map((sec) => (
            <div key={sec.id} className="space-y-2 border-b pb-3 last:border-b-0">
              <p className="text-xs font-extrabold text-neutral-800 dark:text-white">
                {t(sec.title, lang)}
              </p>

              {sec.nodes[0]?.questions.slice(0, 3).map((q, qIdx) => {
                const ans = q.sampleAnswer
                  ? t(q.sampleAnswer, lang)
                  : t(q.options.find((o) => o.correct)?.text ?? "", lang);
                return (
                  <div
                    key={q.id}
                    className="rounded-xl border bg-white p-3 text-xs dark:border-slate-700 dark:bg-[#131f24]"
                  >
                    <p className="font-bold text-neutral-800 dark:text-white">
                      {qIdx + 1}. {t(q.question, lang)}
                    </p>
                    <p className="mt-1 font-semibold text-green-700 dark:text-emerald-400">
                      ✓ {ans}
                    </p>
                  </div>
                );
              })}

              {sec.paper2Sections && sec.paper2Sections.length > 0 && (
                <div className="space-y-2 pt-2">
                  <p className="text-xs font-extrabold uppercase text-indigo-600 dark:text-indigo-400">
                    Kertas 2 — Skema Pemarkahan (Q1–Q{sec.paper2Sections.length})
                  </p>
                  {sec.paper2Sections.map((secQ) => {
                    const open = !!revealedK2[secQ.id];
                    return (
                      <div
                        key={secQ.id}
                        className="rounded-xl border bg-white p-3 text-xs dark:border-slate-700 dark:bg-[#131f24]"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-extrabold text-indigo-700 dark:text-indigo-300">
                            Section {secQ.section} • Q{secQ.questionNumber} [
                            {secQ.totalMarks}m]
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setRevealedK2((p) => ({
                                ...p,
                                [secQ.id]: !p[secQ.id],
                              }))
                            }
                            className="inline-flex items-center gap-1 font-bold text-sky-600"
                          >
                            {open ? (
                              <EyeOff className="h-3.5 w-3.5" />
                            ) : (
                              <Eye className="h-3.5 w-3.5" />
                            )}
                            {open ? "Hide" : "Skema"}
                          </button>
                        </div>
                        <p className="mt-1 font-semibold">{t(secQ.stem, lang)}</p>
                        {open && (
                          <ul className="mt-2 space-y-1">
                            {secQ.parts.map((pt) => (
                              <li
                                key={pt.label}
                                className="rounded bg-green-50 p-1.5 text-green-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                              >
                                <strong>{pt.label}:</strong>{" "}
                                {t(pt.answer, lang)}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Continuous Duolingo Winding Roadmap Across ALL Chapters / Years */}
      <div className="space-y-12">
        {sections.map((section, secIdx) => {
          const sectionCompleted = section.nodes.every((n) => isNodeDone(n.id));

          return (
            <div key={section.id} className="relative">
              {/* Chapter Divider Line (like "Explore Beijing" in screenshot) for Section 2+ */}
              {secIdx > 0 && (
                <div className="mb-8 flex items-center gap-4">
                  <div className="h-0.5 flex-1 bg-slate-200 dark:bg-slate-700" />
                  <span className="max-w-[75%] text-center text-sm font-extrabold text-neutral-500 dark:text-slate-300">
                    {t(section.title, lang)}
                  </span>
                  <div className="h-0.5 flex-1 bg-slate-200 dark:bg-slate-700" />
                </div>
              )}

              {/* Winding Zig-Zag Circle Nodes for this Chapter/Year */}
              <div className="relative flex flex-col items-center">
                {section.nodes.map((node, nodeIdx) => {
                  const done = isNodeDone(node.id);
                  const isCurrent = node.id === firstUnfinishedId;
                  const isJumpTarget =
                    secIdx > 0 && nodeIdx === 0 && !done && !isCurrent;

                  const cycle = nodeIdx % 4;
                  const xOffset =
                    cycle === 0 ? 0 : cycle === 1 ? -48 : cycle === 2 ? 0 : 48;

                  const Icon = done
                    ? Check
                    : isJumpTarget
                      ? FastForward
                      : node.kind === "k2"
                        ? PenTool
                        : node.kind === "crown"
                          ? Crown
                          : Star;

                  return (
                    <div
                      key={node.id}
                      className="relative flex flex-col items-center"
                      style={{
                        transform: `translateX(${xOffset}px)`,
                        marginTop: nodeIdx === 0 ? 8 : 26,
                      }}
                    >
                      {/* Subject-Themed Character Stickers along the side of the roadmap */}
                      {nodeIdx === 1 && (
                        <div
                          className={cn(
                            "pointer-events-none absolute top-0 hidden sm:block",
                            secIdx % 2 === 0 ? "-right-36" : "-left-36"
                          )}
                        >
                          <SubjectAvatar
                            subjectId={subjectId}
                            state={
                              sectionCompleted
                                ? "correct"
                                : secIdx % 2 === 0
                                  ? "thinking"
                                  : "ready"
                            }
                            size={84}
                            className={cn(!sectionCompleted && secIdx > 1 && "opacity-85")}
                          />
                        </div>
                      )}

                      {isCurrent && (
                        <div className="mb-2 animate-bounce rounded-xl border-2 border-sky-200 bg-white px-3.5 py-1 text-xs font-extrabold uppercase tracking-wide text-[#1cb0f6] shadow-sm">
                          {lang === "ms" ? "MULA" : "START"}
                        </div>
                      )}

                      {isJumpTarget && (
                        <div className="mb-2 rounded-xl border-2 border-purple-200 bg-white px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-purple-600 shadow-sm">
                          {lang === "ms" ? "LOMPAT SINI?" : "JUMP HERE?"}
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={() => setActiveSession({ node, section })}
                        className={cn(
                          "flex h-[74px] w-[74px] items-center justify-center rounded-full border-b-8 transition hover:scale-105 active:translate-y-1",
                          done
                            ? "border-amber-600 bg-amber-400 text-white"
                            : isJumpTarget
                              ? "border-purple-700 bg-purple-600 text-white"
                              : node.kind === "k2"
                                ? "border-indigo-700 bg-indigo-500 text-white"
                                : isCurrent
                                  ? "border-sky-600 bg-[#1cb0f6] text-white"
                                  : "border-emerald-600 bg-[#58cc02] text-white"
                        )}
                      >
                        <Icon className="h-8 w-8 stroke-[2.5]" />
                      </button>

                      <span className="mt-2 max-w-[200px] text-center text-xs font-extrabold text-neutral-700 dark:text-slate-200">
                        {t(node.label, lang)}
                      </span>
                      <span className="text-[11px] font-semibold text-neutral-400">
                        {node.questions.length}{" "}
                        {lang === "ms" ? "soalan" : "questions"}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
