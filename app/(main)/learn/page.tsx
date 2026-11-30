"use client";

import { useState } from "react";

import {
  BarChart3,
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  FileSpreadsheet,
  Heart,
  Sparkles,
  Trophy,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import {
  DuolingoRoadmap,
  type RoadmapNode,
} from "@/components/duolingo-roadmap";
import type { QuizItem } from "@/components/spm-quiz-runner";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { MAX_HEARTS } from "@/constants";
import { calculateStudentAnalysis } from "@/lib/analysis";
import { t, UI_TEXT, type LocalizedText } from "@/lib/i18n";
import {
  getSubjectById,
  SPM_SUBJECTS,
  type SpmChapter,
  type SpmQuestion,
} from "@/lib/spm-data";
import {
  getPastYearPapersForSubject,
  PAST_YEAR_SPM_YEARS,
  type PastYearSpmPaper,
} from "@/lib/spm-past-years";
import { getPhysics2024K2QuizItems } from "@/lib/spm-physics-2024";
import { cn } from "@/lib/utils";
import { useExamkuStore } from "@/store/use-examku-store";

type ActiveRoadmapState = {
  headerTag: LocalizedText;
  title: LocalizedText;
  chapterId?: string;
  form?: 4 | 5;
  drillKind?: "prediction" | "mrsm" | "sbp" | "school";
  nodes: RoadmapNode[];
  paper2Sections?: PastYearSpmPaper["paper2Sections"];
};

function chunkQuestions(questions: SpmQuestion[], size = 10): SpmQuestion[][] {
  const chunks: SpmQuestion[][] = [];
  for (let i = 0; i < questions.length; i += size) {
    chunks.push(questions.slice(i, i + size));
  }
  return chunks;
}

export default function LearnPage() {
  const {
    lang,
    activeSubjectId,
    setActiveSubject,
    activeFormFilter,
    setActiveFormFilter,
    hearts,
    points,
    completedLessonIds,
    chapterAttempts,
    drillAttempts,
    refillGuestHearts,
  } = useExamkuStore();

  const [selectedPastYear, setSelectedPastYear] = useState<number | "all">(
    "all"
  );
  const [expandedPaperIds, setExpandedPaperIds] = useState<
    Record<string, boolean>
  >({});
  const [expandedChapterIds, setExpandedChapterIds] = useState<
    Record<string, boolean>
  >({});
  const [activeRoadmap, setActiveRoadmap] =
    useState<ActiveRoadmapState | null>(null);

  const subject = getSubjectById(activeSubjectId);
  const completedSet = new Set(completedLessonIds);
  const pastYearPapers = getPastYearPapersForSubject(subject.id);

  // Open Duolingo-style Zig-Zag Roadmap for either an SPM Past Paper (K1 + K2 merged) OR a Chapter!
  if (activeRoadmap) {
    return (
      <DuolingoRoadmap
        headerTag={activeRoadmap.headerTag}
        title={activeRoadmap.title}
        subjectId={subject.id}
        chapterId={activeRoadmap.chapterId}
        form={activeRoadmap.form}
        drillKind={activeRoadmap.drillKind}
        nodes={activeRoadmap.nodes}
        paper2Sections={activeRoadmap.paper2Sections}
        onBack={() => setActiveRoadmap(null)}
      />
    );
  }

  const openPastPaperRoadmap = (paper: PastYearSpmPaper) => {
    const k1Chunks = chunkQuestions(paper.questions, 10);
    const nodes: RoadmapNode[] = k1Chunks.map((chunk, idx) => {
      const startNum = idx * 10 + 1;
      const endNum = idx * 10 + chunk.length;
      return {
        id: `${paper.id}-k1-part-${idx + 1}`,
        label: {
          en: `Paper 1 • Q${startNum}–Q${endNum}`,
          ms: `Kertas 1 • Soalan ${startNum}–${endNum}`,
        },
        kind: "k1",
        questions: chunk,
      };
    });

    // If paper has real K2 structured/drawing questions (e.g. SPM 2024 Physics)
    if (paper.id === "spm-physics-2024") {
      nodes.push({
        id: `${paper.id}-k2-interactive`,
        label: {
          en: "Paper 2 • Typed & Drawing",
          ms: "Kertas 2 • Taip & Lukis Rajah",
        },
        kind: "k2",
        questions: getPhysics2024K2QuizItems(),
      });
    } else {
      // Also attach a Kertas 2 Typed KBAT reflection checkpoint for every SPM year
      const firstQ = paper.questions[0];
      if (firstQ) {
        const ans = firstQ.options.find((o) => o.correct);
        const typedQ: QuizItem = {
          id: `${paper.id}-k2-typed`,
          type: "KBAT",
          inputMode: "typed",
          yearTag: `SPM ${paper.year} K2`,
          question: {
            en: `[Kertas 2 Written Practice] Explain the key SPM concept behind: "${firstQ.question.en}"`,
            ms: `[Latihan Bertulis Kertas 2] Terangkan konsep SPM utama bagi: "${firstQ.question.ms}"`,
          },
          options: [],
          correctKeywords: ans ? [ans.text.en.slice(0, 6), ans.text.ms.slice(0, 6)] : [],
          sampleAnswer: firstQ.explanation,
          explanation: firstQ.explanation,
        };
        nodes.push({
          id: `${paper.id}-k2-checkpoint`,
          label: {
            en: "Paper 2 • Written KBAT",
            ms: "Kertas 2 • Bertulis KBAT",
          },
          kind: "k2",
          questions: [typedQ],
        });
      }
    }

    setActiveRoadmap({
      headerTag: {
        en: `SPM ${paper.year} • ${subject.shortTitle}`,
        ms: `SPM ${paper.year} • ${subject.shortTitle}`,
      },
      title: paper.title,
      drillKind: "prediction",
      nodes,
      paper2Sections: paper.paper2Sections,
    });
  };

  const openChapterRoadmap = (chapter: SpmChapter) => {
    const chapterQuestions = chapter.lessons.flatMap((l) => l.questions);
    const firstQ = chapterQuestions[0];
    const correctOpt = firstQ?.options.find((o) => o.correct);

    const nodes: RoadmapNode[] = [
      {
        id: `${chapter.id}-node-1`,
        label: {
          en: `Part 1: Concept Quiz`,
          ms: `Bahagian 1: Kuiz Konsep`,
        },
        kind: "chapter",
        questions: chapterQuestions,
      },
      {
        id: `${chapter.id}-node-2`,
        label: {
          en: `Part 2: Written / Typed Drill`,
          ms: `Bahagian 2: Latihan Taip`,
        },
        kind: "k2",
        questions: firstQ
          ? [
              {
                id: `${chapter.id}-typed-1`,
                type: "KBAT",
                inputMode: "typed",
                yearTag: `F${chapter.form} Ch.${chapter.chapterNumber}`,
                question: {
                  en: `Explain in your own words: ${firstQ.question.en}`,
                  ms: `Terangkan dengan ringkas: ${firstQ.question.ms}`,
                },
                options: [],
                correctKeywords: correctOpt
                  ? [
                      correctOpt.text.en.split(" ")[0],
                      correctOpt.text.ms.split(" ")[0],
                    ]
                  : [],
                sampleAnswer: correctOpt
                  ? correctOpt.text
                  : firstQ.explanation,
                explanation: firstQ.explanation,
              },
            ]
          : chapterQuestions,
      },
      {
        id: `${chapter.id}-node-3`,
        label: {
          en: `Part 3: Diagram / Mind-Map Sketch`,
          ms: `Bahagian 3: Lakaran Rajah / Peta Minda`,
        },
        kind: "crown",
        questions: [
          {
            id: `${chapter.id}-draw-1`,
            type: "KBAT",
            inputMode: "drawing",
            yearTag: `F${chapter.form} Ch.${chapter.chapterNumber}`,
            question: {
              en: `Sketch a quick diagram, graph, or concept map summarizing "${chapter.title.en}".`,
              ms: `Lakar rajah, graf atau peta minda ringkas bagi "${chapter.title.ms}".`,
            },
            options: [],
            sampleAnswer: chapter.description,
            explanation: firstQ?.explanation ?? chapter.description,
          },
        ],
      },
    ];

    setActiveRoadmap({
      headerTag: {
        en: `FORM ${chapter.form} • CHAPTER ${chapter.chapterNumber}`,
        ms: `TINGKATAN ${chapter.form} • BAB ${chapter.chapterNumber}`,
      },
      title: chapter.title,
      chapterId: chapter.id,
      form: chapter.form,
      nodes,
    });
  };

  const analysis = calculateStudentAnalysis(
    chapterAttempts,
    completedLessonIds,
    drillAttempts
  );
  const subjectAnalysis = analysis.subjectAnalyses.find(
    (s) => s.subject.id === subject.id
  );

  const formChapters =
    activeFormFilter === 4 || activeFormFilter === 5
      ? subject.chapters.filter((ch) => ch.form === activeFormFilter)
      : [];

  const visiblePastPapers =
    selectedPastYear === "all"
      ? pastYearPapers
      : pastYearPapers.filter((p) => p.year === selectedPastYear);

  return (
    <div className="flex flex-col-reverse gap-8 px-4 pb-16 lg:flex-row-reverse lg:px-6">
      {/* Right Sticky Panel */}
      <aside className="w-full shrink-0 space-y-5 lg:w-[300px]">
        <div className="rounded-2xl border-2 bg-white p-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-bold">
              <span className="text-2xl">{subject.emoji}</span>
              <span className="text-sm text-neutral-700">
                {subject.shortTitle}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center font-bold text-orange-500">
                <Image
                  src="/points.svg"
                  height={22}
                  width={22}
                  alt="XP"
                  className="mr-1"
                />
                {points}
              </div>

              <div className="flex items-center font-bold text-rose-500">
                <Heart className="mr-1 h-5 w-5 fill-rose-500" />
                {hearts}
              </div>
            </div>
          </div>

          {hearts < MAX_HEARTS && (
            <Button
              size="sm"
              variant="primaryOutline"
              className="mt-3 w-full"
              disabled={points < 50}
              onClick={() => refillGuestHearts()}
            >
              {lang === "ms" ? "Isi Nyawa (50 XP)" : "Refill Hearts (50 XP)"}
            </Button>
          )}
        </div>

        {/* Live Readiness Card */}
        <div className="space-y-3 rounded-2xl border-2 bg-white p-4">
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-1.5 text-sm font-extrabold text-neutral-800">
              <BarChart3 className="h-4 w-4 text-emerald-600" />
              {t(UI_TEXT.analysis.overallReadiness, lang)}
            </h3>
            <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-extrabold text-emerald-700">
              {analysis.overallReadinessPct}% ({analysis.projectedGrade})
            </span>
          </div>

          <Progress value={analysis.overallReadinessPct} className="h-2.5" />

          <div className="flex justify-between text-xs text-neutral-500">
            <span>{subject.shortTitle}:</span>
            <span className="font-bold text-neutral-700">
              {subjectAnalysis?.readinessPct ?? 0}%
            </span>
          </div>

          <Button size="sm" variant="secondary" className="w-full" asChild>
            <Link href="/analysis">{t(UI_TEXT.quiz.viewAnalysis, lang)}</Link>
          </Button>
        </div>

        <div className="space-y-2 rounded-2xl border-2 bg-slate-50 p-4">
          <Button
            variant="primaryOutline"
            size="sm"
            className="w-full justify-start gap-2"
            asChild
          >
            <Link href="/predictions">
              <Sparkles className="h-4 w-4 text-amber-500" />
              {t(UI_TEXT.nav.predictions, lang)}
            </Link>
          </Button>
          <Button
            variant="primaryOutline"
            size="sm"
            className="w-full justify-start gap-2"
            asChild
          >
            <Link href="/papers">
              <FileSpreadsheet className="h-4 w-4 text-purple-600" />
              {t(UI_TEXT.nav.papers, lang)}
            </Link>
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1">
        {/* Top Bar: Inline All-Subjects Selector + SPM | Form 4 | Form 5 Buttons */}
        <div className="sticky top-0 z-20 mb-6 space-y-3 border-b-2 bg-white pb-4 pt-1">
          {/* Subject Pills directly inside Learn (since Subjects sidebar menu was removed) */}
          <div className="flex flex-wrap gap-1.5">
            {SPM_SUBJECTS.map((sub) => (
              <Button
                key={sub.id}
                size="sm"
                variant={activeSubjectId === sub.id ? "secondary" : "ghost"}
                onClick={() => setActiveSubject(sub.id)}
                className="h-8 px-2.5 text-xs font-extrabold"
              >
                <span className="mr-1">{sub.emoji}</span>
                {sub.shortTitle}
              </Button>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-lg font-extrabold text-neutral-800">
                {subject.emoji} {t(subject.title, lang)}
              </h1>
              <p className="text-xs text-neutral-500">
                SPM Code {subject.code} •{" "}
                {subject.category === "main"
                  ? lang === "ms"
                    ? "Subjek Teras"
                    : "Main Subject"
                  : "STEM Elective"}
              </p>
            </div>

            <div className="flex gap-2">
              <Button
                size="sm"
                variant={activeFormFilter === "all" ? "secondary" : "primaryOutline"}
                onClick={() => setActiveFormFilter("all")}
                className="font-extrabold"
              >
                SPM
              </Button>
              <Button
                size="sm"
                variant={activeFormFilter === 4 ? "secondary" : "primaryOutline"}
                onClick={() => setActiveFormFilter(4)}
                className="font-extrabold"
              >
                {t(UI_TEXT.subjectsPage.form4, lang)}
              </Button>
              <Button
                size="sm"
                variant={activeFormFilter === 5 ? "secondary" : "primaryOutline"}
                onClick={() => setActiveFormFilter(5)}
                className="font-extrabold"
              >
                {t(UI_TEXT.subjectsPage.form5, lang)}
              </Button>
            </div>
          </div>

          {/* 5 Past Year quick selector in SPM mode */}
          {activeFormFilter === "all" && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-xs font-extrabold uppercase tracking-wide text-neutral-500">
                {lang === "ms" ? "5 Tahun SPM:" : "5 Past Years:"}
              </span>
              <Button
                size="sm"
                variant={selectedPastYear === "all" ? "primary" : "ghost"}
                onClick={() => setSelectedPastYear("all")}
              >
                {lang === "ms" ? "Semua (2021–2025)" : "All (2021–2025)"}
              </Button>
              {PAST_YEAR_SPM_YEARS.map((yr) => (
                <Button
                  key={yr}
                  size="sm"
                  variant={selectedPastYear === yr ? "primary" : "primaryOutline"}
                  onClick={() => setSelectedPastYear(yr)}
                >
                  SPM {yr}
                </Button>
              ))}
            </div>
          )}
        </div>

        {/* ================= SPM MODE: 5 PAST-YEAR CARDS (ONE MERGED K1+K2 ROADMAP BUTTON) ================= */}
        {activeFormFilter === "all" && (
          <div className="space-y-5">
            {visiblePastPapers.map((paper, idx) => {
              const totalNodes =
                Math.ceil(paper.questions.length / 10) + 1;
              const doneNodes = Array.from({ length: totalNodes }).filter(
                (_, i) =>
                  completedSet.has(`${paper.id}-k1-part-${i + 1}`) ||
                  completedSet.has(`${paper.id}-k2-interactive`) ||
                  completedSet.has(`${paper.id}-k2-checkpoint`)
              ).length;
              const pct = Math.min(
                100,
                Math.round((doneNodes / totalNodes) * 100)
              );
              const isCompleted = pct === 100;
              const isHighlight = idx === 0 && !isCompleted;
              const showQA = !!expandedPaperIds[paper.id];

              return (
                <div
                  key={paper.id}
                  className={cn(
                    "overflow-hidden rounded-2xl border-2 p-5 shadow-sm transition-colors",
                    isHighlight
                      ? "border-[#84d8ff] bg-[#ddf4ff] text-neutral-800 dark:border-sky-700 dark:bg-[#1b2b34] dark:text-white"
                      : isCompleted
                        ? "border-slate-200 bg-[#f7f7f7] text-neutral-800 dark:border-slate-700 dark:bg-[#131f24] dark:text-white"
                        : "border-slate-200 bg-white text-neutral-800 dark:border-slate-700 dark:bg-[#131f24] dark:text-white"
                  )}
                >
                  <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
                    <div className="flex-1 space-y-4">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                        <span>SPM {paper.year} • K1 &amp; K2</span>
                        <span>•</span>
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedPaperIds((prev) => ({
                              ...prev,
                              [paper.id]: !prev[paper.id],
                            }))
                          }
                          className="inline-flex items-center gap-1 underline hover:opacity-80"
                        >
                          {showQA ? (
                            <EyeOff className="h-3.5 w-3.5" />
                          ) : (
                            <Eye className="h-3.5 w-3.5" />
                          )}
                          {lang === "ms" ? "LIHAT SOALAN & JAWAPAN" : "SEE Q&A DETAILS"}
                        </button>
                      </div>

                      <div>
                        <h2 className="text-2xl font-extrabold">
                          {t(paper.title, lang)}
                        </h2>
                        <p className="mt-1 text-xs text-neutral-600 dark:text-slate-300">
                          {t(paper.paperFocus, lang)}
                        </p>
                      </div>

                      {isCompleted ? (
                        <div className="flex items-center gap-2 text-sm font-extrabold text-green-600 dark:text-emerald-400">
                          <CheckCircle2 className="h-5 w-5" />
                          {lang === "ms" ? "SELESAI! (100%)" : "COMPLETED! (100%)"}
                        </div>
                      ) : (
                        <div className="flex items-center gap-3">
                          <div className="h-4 flex-1 overflow-hidden rounded-full bg-white/80 dark:bg-slate-700">
                            <div
                              className="h-full rounded-full bg-[#58cc02] transition-all"
                              style={{ width: `${Math.max(pct, 5)}%` }}
                            />
                          </div>
                          <span className="text-xs font-extrabold text-neutral-600 dark:text-slate-300">
                            {pct}%
                          </span>
                          <Trophy className="h-5 w-5 text-green-600 dark:text-slate-400" />
                        </div>
                      )}

                      {/* ONE unified button opening K1 + K2 Roadmap */}
                      <div className="pt-1">
                        <Button
                          size="lg"
                          variant={isHighlight ? "primary" : "primaryOutline"}
                          className="w-full sm:w-auto sm:min-w-[240px]"
                          onClick={() => openPastPaperRoadmap(paper)}
                        >
                          {isCompleted
                            ? lang === "ms"
                              ? `ULANG KAJI SPM ${paper.year}`
                              : `REVIEW SPM ${paper.year}`
                            : lang === "ms"
                              ? `MULA K1 & K2 SPM ${paper.year}`
                              : `CONTINUE SPM ${paper.year}`}
                        </Button>
                      </div>
                    </div>

                    <div className="flex flex-col items-center md:w-[220px]">
                      <div className="relative mb-2 w-full rounded-xl border border-slate-200 bg-white p-3 text-xs font-semibold text-neutral-700 shadow-sm dark:border-slate-600 dark:bg-[#1c2d35] dark:text-slate-100">
                        <p className="line-clamp-2">
                          “{t(paper.samplePreview, lang)}”
                        </p>
                      </div>
                      <Image
                        src="/octopus-study.png"
                        alt="Examku Octopus Mascot"
                        width={96}
                        height={96}
                        className="object-contain drop-shadow-sm"
                      />
                    </div>
                  </div>

                  {showQA && (
                    <div className="mt-5 space-y-3 border-t border-slate-200 pt-4 dark:border-slate-700">
                      {paper.questions.slice(0, 10).map((q, qIdx) => {
                        const correctOpt = q.options.find((o) => o.correct);
                        return (
                          <div
                            key={q.id}
                            className="rounded-xl border border-slate-200 bg-white p-3 text-xs dark:border-slate-700 dark:bg-[#1a2830]"
                          >
                            <p className="font-bold text-neutral-800 dark:text-white">
                              {qIdx + 1}. {t(q.question, lang)}
                            </p>
                            <p className="mt-1 font-semibold text-green-700 dark:text-emerald-400">
                              ✓ {correctOpt ? t(correctOpt.text, lang) : ""}
                            </p>
                          </div>
                        );
                      })}
                      {paper.questions.length > 10 && (
                        <p className="text-xs font-bold text-sky-600">
                          +{paper.questions.length - 10} more questions inside the SPM {paper.year} Roadmap!
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* ================= FORM 4 / FORM 5 MODE: CHAPTER CARDS -> CHAPTER ROADMAP ================= */}
        {(activeFormFilter === 4 || activeFormFilter === 5) && (
          <div className="space-y-5">
            {formChapters.map((chapter, idx) => {
              const doneCount = [1, 2, 3].filter((n) =>
                completedSet.has(`${chapter.id}-node-${n}`)
              ).length;
              const pct = Math.round((doneCount / 3) * 100);
              const allDone = pct === 100;
              const isHighlight = idx === 0 && !allDone;

              const sampleQ = chapter.lessons[0]?.questions[0];
              const showQuestions = !!expandedChapterIds[chapter.id];

              return (
                <div
                  key={chapter.id}
                  className={cn(
                    "overflow-hidden rounded-2xl border-2 p-5 shadow-sm transition-colors",
                    isHighlight
                      ? "border-[#84d8ff] bg-[#ddf4ff] text-neutral-800 dark:border-sky-700 dark:bg-[#1b2b34] dark:text-white"
                      : allDone
                        ? "border-slate-200 bg-[#f7f7f7] text-neutral-800 dark:border-slate-700 dark:bg-[#131f24] dark:text-white"
                        : "border-slate-200 bg-white text-neutral-800 dark:border-slate-700 dark:bg-[#131f24] dark:text-white"
                  )}
                >
                  <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
                    <div className="flex-1 space-y-4">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                        <span>
                          {chapter.form === 4
                            ? lang === "ms"
                              ? `TINGKATAN 4 • BAB ${chapter.chapterNumber}`
                              : `FORM 4 • CHAPTER ${chapter.chapterNumber}`
                            : lang === "ms"
                              ? `TINGKATAN 5 • BAB ${chapter.chapterNumber}`
                              : `FORM 5 • CHAPTER ${chapter.chapterNumber}`}
                        </span>
                        <span>•</span>
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedChapterIds((prev) => ({
                              ...prev,
                              [chapter.id]: !prev[chapter.id],
                            }))
                          }
                          className="inline-flex items-center gap-1 underline hover:opacity-80"
                        >
                          <BookOpen className="h-3.5 w-3.5" />
                          {showQuestions
                            ? lang === "ms"
                              ? "TUTUP BUTIRAN"
                              : "HIDE DETAILS"
                            : lang === "ms"
                              ? "LIHAT SOALAN BAB"
                              : "SEE CHAPTER QUESTIONS"}
                        </button>
                      </div>

                      <div>
                        <h2 className="text-2xl font-extrabold">
                          {t(chapter.title, lang)}
                        </h2>
                        <p className="mt-1 text-xs text-neutral-600 dark:text-slate-300">
                          {t(chapter.description, lang)}
                        </p>
                      </div>

                      {allDone ? (
                        <div className="flex items-center gap-2 text-sm font-extrabold text-green-600 dark:text-emerald-400">
                          <CheckCircle2 className="h-5 w-5" />
                          {lang === "ms" ? "BAB SELESAI!" : "COMPLETED!"}
                        </div>
                      ) : (
                        <div className="flex items-center gap-3">
                          <div className="h-4 flex-1 overflow-hidden rounded-full bg-white/80 dark:bg-slate-700">
                            <div
                              className="h-full rounded-full bg-[#58cc02] transition-all"
                              style={{ width: `${Math.max(pct, 5)}%` }}
                            />
                          </div>
                          <span className="text-xs font-extrabold text-neutral-600 dark:text-slate-300">
                            {pct}%
                          </span>
                          <Trophy className="h-5 w-5 text-green-600 dark:text-slate-400" />
                        </div>
                      )}

                      <div className="pt-1">
                        <Button
                          size="lg"
                          variant={isHighlight ? "primary" : "primaryOutline"}
                          className="w-full sm:w-auto sm:min-w-[230px]"
                          onClick={() => openChapterRoadmap(chapter)}
                        >
                          {allDone
                            ? lang === "ms"
                              ? "ULANG KAJI BAB"
                              : "REVIEW CHAPTER"
                            : lang === "ms"
                              ? "BUKA PETA BAB"
                              : "CONTINUE CHAPTER"}
                        </Button>
                      </div>
                    </div>

                    <div className="flex flex-col items-center md:w-[220px]">
                      {sampleQ && (
                        <div className="mb-2 w-full rounded-xl border border-slate-200 bg-white p-3 text-xs font-semibold text-neutral-700 shadow-sm dark:border-slate-600 dark:bg-[#1c2d35] dark:text-slate-100">
                          <p className="line-clamp-2">
                            “{t(sampleQ.question, lang)}”
                          </p>
                        </div>
                      )}
                      <Image
                        src="/octopus-study.png"
                        alt="Examku Octopus Mascot"
                        width={96}
                        height={96}
                        className="object-contain drop-shadow-sm"
                      />
                    </div>
                  </div>

                  {showQuestions && (
                    <div className="mt-5 space-y-2 border-t border-slate-200 pt-4 dark:border-slate-700">
                      {chapter.lessons.flatMap((l) =>
                        l.questions.map((q, qIdx) => {
                          const correctOpt = q.options.find((o) => o.correct);
                          return (
                            <div
                              key={q.id}
                              className="rounded-xl border border-slate-200 bg-white p-3 text-xs dark:border-slate-700 dark:bg-[#1a2830]"
                            >
                              <p className="font-bold text-neutral-800 dark:text-white">
                                Q{qIdx + 1}: {t(q.question, lang)}
                              </p>
                              <p className="mt-1 text-green-700 dark:text-emerald-400">
                                ✓ {correctOpt ? t(correctOpt.text, lang) : ""}
                              </p>
                            </div>
                          );
                        })
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
