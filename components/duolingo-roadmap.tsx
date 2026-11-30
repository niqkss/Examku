"use client";

import { useState } from "react";

import {
  ArrowLeft,
  BookOpen,
  Check,
  Crown,
  Eye,
  EyeOff,
  PenTool,
  Star,
} from "lucide-react";
import Image from "next/image";

import { SpmQuizRunner, type QuizItem } from "@/components/spm-quiz-runner";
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

type DuolingoRoadmapProps = {
  headerTag: LocalizedText;
  title: LocalizedText;
  subjectId: string;
  chapterId?: string;
  form?: 4 | 5;
  drillKind?: "prediction" | "mrsm" | "sbp" | "school";
  nodes: RoadmapNode[];
  paper2Sections?: Paper2SectionQuestion[];
  onBack: () => void;
};

export const DuolingoRoadmap = ({
  headerTag,
  title,
  subjectId,
  chapterId,
  form = 4,
  drillKind,
  nodes,
  paper2Sections,
  onBack,
}: DuolingoRoadmapProps) => {
  const { lang, completedLessonIds, drillAttempts } = useExamkuStore();
  const [activeNode, setActiveNode] = useState<RoadmapNode | null>(null);
  const [showGuidebook, setShowGuidebook] = useState(false);
  const [revealedK2, setRevealedK2] = useState<Record<string, boolean>>({});

  if (activeNode) {
    return (
      <SpmQuizRunner
        title={activeNode.label}
        subjectId={subjectId}
        chapterId={chapterId}
        form={form}
        lessonId={activeNode.id}
        drillKind={drillKind}
        questions={activeNode.questions}
        backHref="/learn"
        onFinishCustom={() => setActiveNode(null)}
      />
    );
  }

  const isNodeDone = (nodeId: string) =>
    completedLessonIds.includes(nodeId) || !!drillAttempts[nodeId];

  const firstUnfinishedIdx = nodes.findIndex((n) => !isNodeDone(n.id));
  const currentIdx = firstUnfinishedIdx === -1 ? 0 : firstUnfinishedIdx;

  return (
    <div className="mx-auto max-w-[740px] px-4 pb-16">
      {/* Top Colored Banner like Duolingo Screenshot */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#1cb0f6] p-5 text-white shadow-md">
        <div className="space-y-1">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-white/90 hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            {t(headerTag, lang)}
          </button>
          <h1 className="text-xl font-extrabold sm:text-2xl">
            {t(title, lang)}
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

      {/* Expandable Guidebook / Full Q&A + Skema */}
      {showGuidebook && (
        <div className="mb-8 space-y-4 rounded-2xl border-2 border-sky-200 bg-sky-50/50 p-5 dark:border-slate-700 dark:bg-[#1b2b34]">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-sky-700 dark:text-sky-400">
            {lang === "ms"
              ? "Nota Ringkas & Skema Jawapan"
              : "Quick Reference & Official Answers"}
          </h2>

          {nodes.map((node) => (
            <div key={node.id} className="space-y-2">
              <p className="text-xs font-extrabold text-neutral-700 dark:text-slate-200">
                • {t(node.label, lang)} ({node.questions.length}{" "}
                {lang === "ms" ? "soalan" : "Qs"})
              </p>
              <div className="space-y-2">
                {node.questions.map((q, qIdx) => {
                  const ans =
                    q.sampleAnswer
                      ? t(q.sampleAnswer, lang)
                      : t(
                          q.options.find((o) => o.correct)?.text ?? "",
                          lang
                        );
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
              </div>
            </div>
          ))}

          {paper2Sections && paper2Sections.length > 0 && (
            <div className="space-y-3 border-t pt-4">
              <p className="text-xs font-extrabold uppercase text-indigo-600 dark:text-indigo-400">
                Kertas 2 — Skema Pemarkahan (Q1–Q{paper2Sections.length})
              </p>
              {paper2Sections.map((secQ) => {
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
                            <strong>{pt.label}:</strong> {t(pt.answer, lang)}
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
      )}

      {/* Duolingo-Style Zig-Zag Winding Circle Roadmap */}
      <div className="relative flex flex-col items-center py-4">
        {nodes.map((node, index) => {
          const done = isNodeDone(node.id);
          const isCurrent = index === currentIdx;
          const cycle = index % 4;
          const xOffset =
            cycle === 0 ? 0 : cycle === 1 ? -46 : cycle === 2 ? 0 : 46;

          const Icon = done
            ? Check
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
                marginTop: index === 0 ? 12 : 28,
              }}
            >
              {/* Side Octopus Mascot Sticker mid-way down the roadmap */}
              {index === 1 && (
                <div className="pointer-events-none absolute -right-36 top-0 hidden sm:block">
                  <Image
                    src="/octopus-study.png"
                    alt="Examku Octopus"
                    width={90}
                    height={90}
                    className="object-contain"
                  />
                </div>
              )}

              {isCurrent && (
                <div className="mb-2 animate-bounce rounded-xl border-2 border-sky-200 bg-white px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wide text-[#1cb0f6] shadow-sm">
                  {lang === "ms" ? "MULA" : "START"}
                </div>
              )}

              <button
                type="button"
                onClick={() => setActiveNode(node)}
                className={cn(
                  "flex h-[76px] w-[76px] items-center justify-center rounded-full border-b-8 transition hover:scale-105 active:translate-y-1",
                  done
                    ? "border-amber-600 bg-amber-400 text-white"
                    : node.kind === "k2"
                      ? "border-indigo-700 bg-indigo-500 text-white"
                      : isCurrent
                        ? "border-sky-600 bg-[#1cb0f6] text-white"
                        : "border-emerald-600 bg-[#58cc02] text-white"
                )}
              >
                <Icon className="h-9 w-9 stroke-[2.5]" />
              </button>

              <span className="mt-2 max-w-[190px] text-center text-xs font-extrabold text-neutral-700 dark:text-slate-200">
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
};
