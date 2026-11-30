"use client";

import { useState } from "react";

import {
  BarChart3,
  BookOpen,
  CheckCircle2,
  FileSpreadsheet,
  Heart,
  Trophy,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import {
  DuolingoRoadmap,
  type RoadmapNode,
  type RoadmapSection,
} from "@/components/duolingo-roadmap";
import type { QuizItem } from "@/components/spm-quiz-runner";
import { SubjectAvatar } from "@/components/subject-avatar";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { MAX_HEARTS } from "@/constants";
import { calculateStudentAnalysis } from "@/lib/analysis";
import { t, UI_TEXT, type LocalizedText } from "@/lib/i18n";
import {
  getSubjectById,
  SPM_SUBJECTS,
  type SpmQuestion,
  type SpmSubject,
} from "@/lib/spm-data";
import { getAddmaths2021K2QuizItems } from "@/lib/spm-addmaths-2021";
import { getAddmaths2022K2QuizItems } from "@/lib/spm-addmaths-2022";
import { getAddmaths2023K2QuizItems } from "@/lib/spm-addmaths-2023";
import { getAddmaths2024K2QuizItems } from "@/lib/spm-addmaths-2024";
import { getAddmaths2025K2QuizItems } from "@/lib/spm-addmaths-2025";
import { getBiology2021K2QuizItems } from "@/lib/spm-biology-2021";
import { getBiology2023K2QuizItems } from "@/lib/spm-biology-2023";
import { getBiology2024K2QuizItems } from "@/lib/spm-biology-2024";
import { getChemistry2021K2QuizItems } from "@/lib/spm-chemistry-2021";
import { getChemistry2022K2QuizItems } from "@/lib/spm-chemistry-2022";
import { getChemistry2023K2QuizItems } from "@/lib/spm-chemistry-2023";
import { getChemistry2024K2QuizItems } from "@/lib/spm-chemistry-2024";
import { getChemistry2025K2QuizItems } from "@/lib/spm-chemistry-2025";
import { getMatematik2021K2QuizItems } from "@/lib/spm-matematik-2021";
import { getMatematik2022K2QuizItems } from "@/lib/spm-matematik-2022";
import { getMatematik2023K2QuizItems } from "@/lib/spm-matematik-2023";
import { getMatematik2024K2QuizItems } from "@/lib/spm-matematik-2024";
import { getMatematik2025K2QuizItems } from "@/lib/spm-matematik-2025";
import { getPastYearPapersForSubject } from "@/lib/spm-past-years";
import { getPhysics2021K2QuizItems } from "@/lib/spm-physics-2021";
import { getPhysics2022K2QuizItems } from "@/lib/spm-physics-2022";
import { getPhysics2023K2QuizItems } from "@/lib/spm-physics-2023";
import { getPhysics2024K2QuizItems } from "@/lib/spm-physics-2024";
import { getPhysics2025K2QuizItems } from "@/lib/spm-physics-2025";
import { getSejarah2021K2QuizItems } from "@/lib/spm-sejarah-2021";
import { getSejarah2022K2QuizItems } from "@/lib/spm-sejarah-2022";
import { getSejarah2023K2QuizItems } from "@/lib/spm-sejarah-2023";
import { getSejarah2024K2QuizItems } from "@/lib/spm-sejarah-2024";
import { getSejarah2025K2QuizItems } from "@/lib/spm-sejarah-2025";
import { cn } from "@/lib/utils";
import { useExamkuStore } from "@/store/use-examku-store";

type ActiveRoadmapState = {
  headerTag: LocalizedText;
  subjectTitle: LocalizedText;
  subjectId: string;
  drillKind?: "prediction" | "mrsm" | "sbp" | "school";
  sections: RoadmapSection[];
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

  const [expandedSubjectIds, setExpandedSubjectIds] = useState<
    Record<string, boolean>
  >({});
  const [activeRoadmap, setActiveRoadmap] =
    useState<ActiveRoadmapState | null>(null);

  const activeSubject = getSubjectById(activeSubjectId);
  const completedSet = new Set(completedLessonIds);

  if (activeRoadmap) {
    return (
      <DuolingoRoadmap
        headerTag={activeRoadmap.headerTag}
        subjectTitle={activeRoadmap.subjectTitle}
        subjectId={activeRoadmap.subjectId}
        drillKind={activeRoadmap.drillKind}
        sections={activeRoadmap.sections}
        onBack={() => setActiveRoadmap(null)}
      />
    );
  }

  const openSubjectRoadmap = (subject: SpmSubject) => {
    setActiveSubject(subject.id);

    // Mode 1: SPM -> Opens continuous roadmap of all 5 Past-Year SPM papers (2021-2025, K1 + K2 merged!)
    if (activeFormFilter === "all") {
      const papers = getPastYearPapersForSubject(subject.id);
      const sections: RoadmapSection[] = papers.map((paper) => {
        const k1Chunks = chunkQuestions(paper.questions, 10);
        const nodes: RoadmapNode[] = k1Chunks.map((chunk, idx) => {
          const startNum = idx * 10 + 1;
          const endNum = idx * 10 + chunk.length;
          return {
            id: `${paper.id}-k1-part-${idx + 1}`,
            label: {
              en: `SPM ${paper.year} K1 • Q${startNum}–Q${endNum}`,
              ms: `SPM ${paper.year} K1 • Soalan ${startNum}–${endNum}`,
            },
            kind: "k1",
            questions: chunk,
          };
        });

        const k2FactoryByPaperId: Record<string, () => QuizItem[]> = {
          "spm-physics-2021": getPhysics2021K2QuizItems,
          "spm-physics-2022": getPhysics2022K2QuizItems,
          "spm-physics-2023": getPhysics2023K2QuizItems,
          "spm-physics-2024": getPhysics2024K2QuizItems,
          "spm-physics-2025": getPhysics2025K2QuizItems,
          "spm-sejarah-2021": getSejarah2021K2QuizItems,
          "spm-sejarah-2022": getSejarah2022K2QuizItems,
          "spm-sejarah-2023": getSejarah2023K2QuizItems,
          "spm-sejarah-2024": getSejarah2024K2QuizItems,
          "spm-sejarah-2025": getSejarah2025K2QuizItems,
          "spm-chemistry-2021": getChemistry2021K2QuizItems,
          "spm-chemistry-2022": getChemistry2022K2QuizItems,
          "spm-chemistry-2023": getChemistry2023K2QuizItems,
          "spm-chemistry-2024": getChemistry2024K2QuizItems,
          "spm-chemistry-2025": getChemistry2025K2QuizItems,
          "spm-biology-2021": getBiology2021K2QuizItems,
          "spm-biology-2023": getBiology2023K2QuizItems,
          "spm-biology-2024": getBiology2024K2QuizItems,
          "spm-addmaths-2021": getAddmaths2021K2QuizItems,
          "spm-addmaths-2022": getAddmaths2022K2QuizItems,
          "spm-addmaths-2023": getAddmaths2023K2QuizItems,
          "spm-addmaths-2024": getAddmaths2024K2QuizItems,
          "spm-addmaths-2025": getAddmaths2025K2QuizItems,
          "spm-matematik-2021": getMatematik2021K2QuizItems,
          "spm-matematik-2022": getMatematik2022K2QuizItems,
          "spm-matematik-2023": getMatematik2023K2QuizItems,
          "spm-matematik-2024": getMatematik2024K2QuizItems,
          "spm-matematik-2025": getMatematik2025K2QuizItems,
        };

        const realK2Factory = k2FactoryByPaperId[paper.id];
        if (realK2Factory) {
          nodes.push({
            id: `${paper.id}-k2-interactive`,
            label: {
              en: `SPM ${paper.year} K2 • Typed & Drawing`,
              ms: `SPM ${paper.year} K2 • Taip & Lukis Rajah`,
            },
            kind: "k2",
            questions: realK2Factory(),
          });
        } else if (paper.questions[0]) {
          const firstQ = paper.questions[0];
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
            correctKeywords: ans
              ? [ans.text.en.slice(0, 6), ans.text.ms.slice(0, 6)]
              : [],
            sampleAnswer: firstQ.explanation,
            explanation: firstQ.explanation,
          };
          nodes.push({
            id: `${paper.id}-k2-checkpoint`,
            label: {
              en: `SPM ${paper.year} K2 • Written KBAT`,
              ms: `SPM ${paper.year} K2 • Bertulis KBAT`,
            },
            kind: "k2",
            questions: [typedQ],
          });
        }

        return {
          id: paper.id,
          title: paper.title,
          nodes,
          paper2Sections: paper.paper2Sections,
        };
      });

      setActiveRoadmap({
        headerTag: { en: "SPM PAST YEARS (2021–2025)", ms: "KERTAS SPM LEPAS (2021–2025)" },
        subjectTitle: subject.title,
        subjectId: subject.id,
        drillKind: "prediction",
        sections,
      });
      return;
    }

    // Mode 2 & 3: Form 4 or Form 5 -> Opens ONE continuous roadmap across ALL chapters of that Form!
    const formNum = activeFormFilter;
    const chapters = subject.chapters.filter((ch) => ch.form === formNum);

    const sections: RoadmapSection[] = chapters.map((chapter) => {
      const chapterQuestions = chapter.lessons.flatMap((l) => l.questions);
      const firstQ = chapterQuestions[0];
      const correctOpt = firstQ?.options.find((o) => o.correct);

      const nodes: RoadmapNode[] = [
        {
          id: `${chapter.id}-node-1`,
          label: {
            en: `Ch.${chapter.chapterNumber} • Concept Quiz`,
            ms: `Bab ${chapter.chapterNumber} • Kuiz Konsep`,
          },
          kind: "chapter",
          questions: chapterQuestions,
        },
        {
          id: `${chapter.id}-node-2`,
          label: {
            en: `Ch.${chapter.chapterNumber} • Written / Typed`,
            ms: `Bab ${chapter.chapterNumber} • Latihan Taip`,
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
            en: `Ch.${chapter.chapterNumber} • Diagram Sketch`,
            ms: `Bab ${chapter.chapterNumber} • Lakaran Rajah`,
          },
          kind: "crown",
          questions: [
            {
              id: `${chapter.id}-draw-1`,
              type: "KBAT",
              inputMode: "drawing",
              yearTag: `F${chapter.form} Ch.${chapter.chapterNumber}`,
              question: {
                en: `Sketch a diagram, graph, or mind-map summarizing "${chapter.title.en}".`,
                ms: `Lakar rajah, graf atau peta minda ringkas bagi "${chapter.title.ms}".`,
              },
              options: [],
              sampleAnswer: chapter.description,
              explanation: firstQ?.explanation ?? chapter.description,
            },
          ],
        },
      ];

      return {
        id: chapter.id,
        title: chapter.title,
        chapterId: chapter.id,
        form: chapter.form,
        nodes,
      };
    });

    setActiveRoadmap({
      headerTag: {
        en: `FORM ${formNum} • ALL ${chapters.length} CHAPTERS`,
        ms: `TINGKATAN ${formNum} • SEMUA ${chapters.length} BAB`,
      },
      subjectTitle: subject.title,
      subjectId: subject.id,
      sections,
    });
  };

  const analysis = calculateStudentAnalysis(
    chapterAttempts,
    completedLessonIds,
    drillAttempts
  );
  const activeSubjectAnalysis = analysis.subjectAnalyses.find(
    (s) => s.subject.id === activeSubject.id
  );

  return (
    <div className="flex flex-col-reverse gap-8 px-4 pb-16 lg:flex-row-reverse lg:px-6">
      {/* Right Sticky Panel */}
      <aside className="w-full shrink-0 space-y-5 lg:w-[300px]">
        <div className="rounded-2xl border-2 bg-white p-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-bold">
              <span className="text-2xl">{activeSubject.emoji}</span>
              <span className="text-sm text-neutral-700">
                {t(activeSubject.shortTitle, lang)}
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
            <span>{t(activeSubject.shortTitle, lang)}:</span>
            <span className="font-bold text-neutral-700">
              {activeSubjectAnalysis?.readinessPct ?? 0}%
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
            <Link href="/papers">
              <FileSpreadsheet className="h-4 w-4 text-purple-600" />
              {t(UI_TEXT.nav.papers, lang)}
            </Link>
          </Button>
        </div>
      </aside>

      {/* Main Content: 3 Mode Buttons + ALL 8 SUBJECTS as Duolingo Section Cards */}
      <div className="flex-1">
        <div className="sticky top-0 z-20 mb-6 flex flex-wrap items-center justify-between gap-3 border-b-2 bg-white pb-4 pt-1">
          <div>
            <h1 className="text-xl font-extrabold text-neutral-800">
              {activeFormFilter === "all"
                ? lang === "ms"
                  ? "Kertas Peperiksaan SPM Sebenar (2021–2025)"
                  : "SPM Past-Year Subjects (2021–2025)"
                : activeFormFilter === 4
                  ? lang === "ms"
                    ? "Subjek SPM — Semua Bab Tingkatan 4"
                    : "SPM Subjects — All Form 4 Chapters"
                  : lang === "ms"
                    ? "Subjek SPM — Semua Bab Tingkatan 5"
                    : "SPM Subjects — All Form 5 Chapters"}
            </h1>
            <p className="text-xs text-neutral-500">
              {lang === "ms"
                ? "Pilih mana-mana subjek di bawah untuk buka peta jalan penuh semua bab & soalan."
                : "Select any subject below to open the full chapter-by-chapter Duolingo roadmap."}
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

        {/* All 8 Subject Cards styled as Duolingo Section Cards */}
        <div className="space-y-5">
          {SPM_SUBJECTS.map((subject, idx) => {
            const chaptersForMode =
              activeFormFilter === 4 || activeFormFilter === 5
                ? subject.chapters.filter((ch) => ch.form === activeFormFilter)
                : subject.chapters;

            const pastPapers = getPastYearPapersForSubject(subject.id);

            const pct =
              activeFormFilter === "all"
                ? Math.round(
                    (pastPapers.filter((p) =>
                      completedSet.has(`${p.id}-k1-part-1`)
                    ).length /
                      pastPapers.length) *
                      100
                  )
                : Math.round(
                    (chaptersForMode.filter((ch) =>
                      completedSet.has(`${ch.id}-node-1`)
                    ).length /
                      Math.max(chaptersForMode.length, 1)) *
                      100
                  );

            const isCompleted = pct === 100;
            const isHighlight =
              (subject.id === activeSubjectId || (idx === 0 && !activeSubjectId)) &&
              !isCompleted;
            const showDetails = !!expandedSubjectIds[subject.id];

            const samplePrompt: LocalizedText =
              activeFormFilter === "all"
                ? {
                    en: `5 Past Years (2021–2025) • ${
                      subject.id === "physics"
                        ? "40 Real 2024 K1 Qs + K2!"
                        : "Kertas 1 & Kertas 2"
                    }`,
                    ms: `5 Tahun Lepas (2021–2025) • ${
                      subject.id === "physics"
                        ? "40 Soalan Sebenar 2024 + K2!"
                        : "Kertas 1 & Kertas 2"
                    }`,
                  }
                : chaptersForMode[0]?.title ?? subject.description;

            return (
              <div
                key={subject.id}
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
                  {/* Left Info + Progress + Action Button */}
                  <div className="flex-1 space-y-4">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                      <span>
                        {subject.category === "main"
                          ? lang === "ms"
                            ? "TERAS"
                            : "MAIN"
                          : "STEM"}{" "}
                        • {subject.code}
                      </span>
                      <span>•</span>
                      <span>
                        {activeFormFilter === "all"
                          ? lang === "ms"
                            ? "5 KERTAS SPM"
                            : "5 SPM PAPERS"
                          : lang === "ms"
                            ? `TINGKATAN ${activeFormFilter} • ${chaptersForMode.length} BAB`
                            : `FORM ${activeFormFilter} • ${chaptersForMode.length} CHAPTERS`}
                      </span>
                      <span>•</span>
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedSubjectIds((prev) => ({
                            ...prev,
                            [subject.id]: !prev[subject.id],
                          }))
                        }
                        className="inline-flex items-center gap-1 underline hover:opacity-80"
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        {showDetails
                          ? lang === "ms"
                            ? "TUTUP SENARAI BAB"
                            : "HIDE CHAPTERS"
                          : lang === "ms"
                            ? "LIHAT SENARAI BAB"
                            : "SEE DETAILS"}
                      </button>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border bg-white text-2xl shadow-sm dark:border-slate-700 dark:bg-[#131f24]">
                        {subject.emoji}
                      </span>
                      <div>
                        <h2 className="text-2xl font-extrabold">
                          {t(subject.title, lang)}
                        </h2>
                        <p className="text-xs text-neutral-600 dark:text-slate-300">
                          {t(subject.description, lang)}
                        </p>
                      </div>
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

                    <div className="pt-1">
                      <Button
                        size="lg"
                        variant={isHighlight ? "primary" : "primaryOutline"}
                        className="w-full sm:w-auto sm:min-w-[240px]"
                        onClick={() => openSubjectRoadmap(subject)}
                      >
                        {isCompleted
                          ? lang === "ms"
                            ? `ULANG KAJI ${t(subject.shortTitle, lang)}`
                            : `REVIEW ${t(subject.shortTitle, lang)}`
                          : isHighlight
                            ? lang === "ms"
                              ? "TERUSKAN PETA JALAN"
                              : "CONTINUE ROADMAP"
                            : lang === "ms"
                              ? `BUKA PETA ${t(subject.shortTitle, lang)}`
                              : `OPEN ${t(subject.shortTitle, lang)} ROADMAP`}
                      </Button>
                    </div>
                  </div>

                  {/* Right Speech Bubble + Subject-Themed SVG Avatar */}
                  <div className="flex flex-col items-center md:w-[220px]">
                    <div className="mb-2 w-full rounded-xl border border-slate-200 bg-white p-3 text-xs font-semibold text-neutral-700 shadow-sm dark:border-slate-600 dark:bg-[#1c2d35] dark:text-slate-100">
                      <p className="line-clamp-2">“{t(samplePrompt, lang)}”</p>
                    </div>
                    <SubjectAvatar
                      subjectId={subject.id}
                      state={isCompleted ? "completed" : isHighlight ? "ready" : "thinking"}
                      size={92}
                    />
                  </div>
                </div>

                {/* Expandable list of all Chapters / Past Years in this subject */}
                {showDetails && (
                  <div className="mt-5 grid gap-2 border-t border-slate-200 pt-4 dark:border-slate-700 sm:grid-cols-2">
                    {activeFormFilter === "all"
                      ? pastPapers.map((p) => (
                          <div
                            key={p.id}
                            className="rounded-xl border border-slate-200 bg-white p-2.5 text-xs font-bold dark:border-slate-700 dark:bg-[#1a2830]"
                          >
                            {t(p.title, lang)} ({p.questions.length} K1 Qs
                            {p.paper2Sections
                              ? ` + ${p.paper2Sections.length} K2 Qs`
                              : ""}
                            )
                          </div>
                        ))
                      : chaptersForMode.map((ch) => (
                          <div
                            key={ch.id}
                            className="rounded-xl border border-slate-200 bg-white p-2.5 text-xs font-bold dark:border-slate-700 dark:bg-[#1a2830]"
                          >
                            {t(ch.title, lang)}
                          </div>
                        ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
