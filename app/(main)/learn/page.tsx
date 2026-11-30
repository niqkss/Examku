"use client";

import { useState } from "react";

import {
  ArrowLeft,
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

import { SpmQuizRunner } from "@/components/spm-quiz-runner";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { MAX_HEARTS } from "@/constants";
import { calculateStudentAnalysis } from "@/lib/analysis";
import { t, UI_TEXT } from "@/lib/i18n";
import { getSubjectById } from "@/lib/spm-data";
import {
  getPastYearPapersForSubject,
  PAST_YEAR_SPM_YEARS,
  type PastYearSpmPaper,
} from "@/lib/spm-past-years";
import { cn } from "@/lib/utils";
import { useExamkuStore } from "@/store/use-examku-store";

export default function LearnPage() {
  const {
    lang,
    activeSubjectId,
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
  const [expandedPaper2Ids, setExpandedPaper2Ids] = useState<
    Record<string, boolean>
  >({});
  const [revealedK2Ids, setRevealedK2Ids] = useState<Record<string, boolean>>(
    {}
  );
  const [expandedChapterIds, setExpandedChapterIds] = useState<
    Record<string, boolean>
  >({});
  const [activePastPaper, setActivePastPaper] =
    useState<PastYearSpmPaper | null>(null);

  const subject = getSubjectById(activeSubjectId);
  const completedSet = new Set(completedLessonIds);
  const pastYearPapers = getPastYearPapersForSubject(subject.id);

  if (activePastPaper) {
    return (
      <SpmQuizRunner
        title={activePastPaper.title}
        subjectId={activePastPaper.subjectId}
        lessonId={activePastPaper.id}
        drillKind="prediction"
        questions={activePastPaper.questions}
        backHref="/learn"
        onFinishCustom={() => setActivePastPaper(null)}
      />
    );
  }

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
      <aside className="w-full shrink-0 space-y-5 lg:w-[320px]">
        <div className="rounded-2xl border-2 bg-white p-4">
          <div className="flex items-center justify-between gap-2">
            <Link href="/courses" className="flex items-center gap-2 font-bold">
              <span className="text-2xl">{subject.emoji}</span>
              <span className="text-sm text-neutral-700">
                {subject.shortTitle}
              </span>
            </Link>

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
        {/* Top Bar with 3 Mode Buttons: SPM | Form 4 | Form 5 */}
        <div className="sticky top-0 z-20 mb-6 space-y-3 border-b-2 bg-white pb-4 pt-1">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Link href="/courses">
                <Button size="sm" variant="ghost">
                  <ArrowLeft className="h-5 w-5 text-neutral-500" />
                </Button>
              </Link>
              <div>
                <h1 className="text-lg font-extrabold text-neutral-800">
                  {subject.emoji} {t(subject.title, lang)}
                </h1>
                <p className="text-xs text-neutral-500">
                  SPM Code {subject.code} •{" "}
                  {t(UI_TEXT.learnPage.changeSubject, lang)}
                </p>
              </div>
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

          {/* When SPM is selected, show the 5 Past Year buttons */}
          {activeFormFilter === "all" && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-xs font-extrabold uppercase tracking-wide text-neutral-500">
                {lang === "ms" ? "5 Tahun SPM Lepas:" : "5 Past Years SPM:"}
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

        {/* ================= SPM MODE: 5 PAST-YEAR SPM SECTION CARDS ================= */}
        {activeFormFilter === "all" && (
          <div className="space-y-5">
            {visiblePastPapers.map((paper, idx) => {
              const drillRec = drillAttempts[paper.id];
              const pct = drillRec
                ? Math.round((drillRec.correct / drillRec.total) * 100)
                : 0;
              const isCompleted = pct === 100;
              const isHighlight = idx === 0 && !isCompleted;
              const showQA = !!expandedPaperIds[paper.id];
              const showK2 = !!expandedPaper2Ids[paper.id];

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
                    {/* Left Info + Progress + Action Button */}
                    <div className="flex-1 space-y-4">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                        <span>SPM {paper.year}</span>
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

                      <div className="flex flex-wrap gap-3 pt-1">
                        <Button
                          size="lg"
                          variant={isHighlight ? "primary" : "primaryOutline"}
                          className="w-full sm:w-auto sm:min-w-[220px]"
                          onClick={() => setActivePastPaper(paper)}
                        >
                          {isCompleted
                            ? lang === "ms"
                              ? `ULANG KAJI K1 (${paper.questions.length} SOALAN)`
                              : `REVIEW K1 (${paper.questions.length} Qs)`
                            : lang === "ms"
                              ? `MULA KERTAS 1 (${paper.questions.length} SOALAN)`
                              : `START PAPER 1 (${paper.questions.length} Qs)`}
                        </Button>

                        {paper.paper2Sections && paper.paper2Sections.length > 0 && (
                          <Button
                            size="lg"
                            variant="secondary"
                            className="w-full sm:w-auto"
                            onClick={() =>
                              setExpandedPaper2Ids((prev) => ({
                                ...prev,
                                [paper.id]: !prev[paper.id],
                              }))
                            }
                          >
                            <FileSpreadsheet className="mr-2 h-4 w-4" />
                            {showK2
                              ? lang === "ms"
                                ? "TUTUP KERTAS 2"
                                : "HIDE PAPER 2"
                              : lang === "ms"
                                ? `KERTAS 2 & SKEMA (${paper.paper2Sections.length} SOALAN)`
                                : `PAPER 2 & SCHEME (${paper.paper2Sections.length} Qs)`}
                          </Button>
                        )}
                      </div>
                    </div>

                    {/* Right Speech Bubble + Original Octopus Mascot */}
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

                  {/* Expandable Kertas 2 (Structured & Essay + Skema Pemarkahan) */}
                  {showK2 && paper.paper2Sections && (
                    <div className="mt-5 space-y-4 border-t border-slate-200 pt-4 dark:border-slate-700">
                      <p className="text-xs font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                        {lang === "ms"
                          ? `Kertas 2 (Bahagian A, B & C) + Skema Pemarkahan Rasmi SPM ${paper.year}`
                          : `Paper 2 (Sections A, B & C) + Official Marking Scheme — SPM ${paper.year}`}
                      </p>
                      {paper.paper2Sections.map((secQ) => {
                        const isRevealed = !!revealedK2Ids[secQ.id];
                        return (
                          <div
                            key={secQ.id}
                            className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 text-sm dark:border-slate-700 dark:bg-[#1a2830]"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="rounded-md bg-indigo-100 px-2.5 py-0.5 text-xs font-extrabold text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-200">
                                {lang === "ms"
                                  ? `Bahagian ${secQ.section} • Soalan ${secQ.questionNumber}`
                                  : `Section ${secQ.section} • Question ${secQ.questionNumber}`}
                              </span>
                              <span className="text-xs font-extrabold text-neutral-500">
                                [{secQ.totalMarks}{" "}
                                {lang === "ms" ? "markah" : "marks"}]
                              </span>
                            </div>

                            <p className="font-bold text-neutral-800 dark:text-white">
                              {t(secQ.stem, lang)}
                            </p>

                            <div className="space-y-2">
                              {secQ.parts.map((part) => (
                                <div
                                  key={part.label}
                                  className="rounded-lg border border-slate-100 bg-slate-50 p-3 text-xs dark:border-slate-700 dark:bg-[#131f24]"
                                >
                                  <div className="flex items-start justify-between gap-2 font-semibold text-neutral-700 dark:text-slate-200">
                                    <span>
                                      <strong>{part.label}</strong>{" "}
                                      {t(part.prompt, lang)}
                                    </span>
                                    <span className="shrink-0 text-[11px] font-bold text-neutral-500">
                                      [{part.marks}m]
                                    </span>
                                  </div>
                                  {isRevealed && (
                                    <p className="mt-2 rounded-md bg-green-100 px-2.5 py-1.5 font-semibold text-green-800 dark:bg-emerald-900/60 dark:text-emerald-300">
                                      ✓ {t(part.answer, lang)}
                                    </p>
                                  )}
                                </div>
                              ))}
                            </div>

                            <Button
                              size="sm"
                              variant={isRevealed ? "ghost" : "primaryOutline"}
                              onClick={() =>
                                setRevealedK2Ids((prev) => ({
                                  ...prev,
                                  [secQ.id]: !prev[secQ.id],
                                }))
                              }
                            >
                              {isRevealed ? (
                                <>
                                  <EyeOff className="mr-1.5 h-3.5 w-3.5" />
                                  {lang === "ms"
                                    ? "Sembunyi Skema"
                                    : "Hide Marking Scheme"}
                                </>
                              ) : (
                                <>
                                  <Eye className="mr-1.5 h-3.5 w-3.5" />
                                  {lang === "ms"
                                    ? "Semak Skema Jawapan"
                                    : "Reveal Marking Scheme"}
                                </>
                              )}
                            </Button>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Expandable Exact SPM Questions & Answers Sheet */}
                  {showQA && (
                    <div className="mt-5 space-y-3 border-t border-slate-200 pt-4 dark:border-slate-700">
                      <p className="text-xs font-extrabold uppercase tracking-wider text-green-700 dark:text-emerald-400">
                        {lang === "ms"
                          ? `Koleksi Soalan & Jawapan Rasmi SPM ${paper.year}`
                          : `Exact Questions & Answers — SPM ${paper.year}`}
                      </p>
                      {paper.questions.map((q, qIdx) => {
                        const correctOpt = q.options.find((o) => o.correct);
                        return (
                          <div
                            key={q.id}
                            className="rounded-xl border border-slate-200 bg-white p-4 text-sm dark:border-slate-700 dark:bg-[#1a2830]"
                          >
                            <p className="font-bold text-neutral-800 dark:text-white">
                              {qIdx + 1}. {t(q.question, lang)}
                            </p>
                            <ul className="mt-2 grid gap-1 text-xs text-neutral-600 dark:text-slate-300 sm:grid-cols-2">
                              {q.options.map((opt, oIdx) => (
                                <li
                                  key={opt.id}
                                  className={cn(
                                    "rounded-md px-2 py-1",
                                    opt.correct &&
                                      "bg-green-100 font-bold text-green-800 dark:bg-emerald-900/60 dark:text-emerald-300"
                                  )}
                                >
                                  {String.fromCharCode(65 + oIdx)}.{" "}
                                  {t(opt.text, lang)}
                                  {opt.correct ? " ✓" : ""}
                                </li>
                              ))}
                            </ul>
                            <p className="mt-2 text-xs text-amber-700 dark:text-amber-300">
                              <strong>
                                {lang === "ms" ? "Jawapan:" : "Answer:"}
                              </strong>{" "}
                              {correctOpt ? t(correctOpt.text, lang) : ""} —{" "}
                              {t(q.explanation, lang)}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* ================= FORM 4 / FORM 5 MODE: CHAPTER SECTION CARDS ================= */}
        {(activeFormFilter === 4 || activeFormFilter === 5) && (
          <div className="space-y-5">
            {formChapters.map((chapter, idx) => {
              const allLessonsDone =
                chapter.lessons.length > 0 &&
                chapter.lessons.every((l) => completedSet.has(l.id));
              const chAttempt = chapterAttempts[chapter.id];
              const pct = allLessonsDone
                ? 100
                : chAttempt && chAttempt.total > 0
                  ? Math.round((chAttempt.correct / chAttempt.total) * 100)
                  : 0;
              const isHighlight = idx === 0 && !allLessonsDone;

              const firstLesson = chapter.lessons[0];
              const sampleQ = firstLesson?.questions[0];
              const showQuestions = !!expandedChapterIds[chapter.id];

              return (
                <div
                  key={chapter.id}
                  className={cn(
                    "overflow-hidden rounded-2xl border-2 p-5 shadow-sm transition-colors",
                    isHighlight
                      ? "border-[#84d8ff] bg-[#ddf4ff] text-neutral-800 dark:border-sky-700 dark:bg-[#1b2b34] dark:text-white"
                      : allLessonsDone
                        ? "border-slate-200 bg-[#f7f7f7] text-neutral-800 dark:border-slate-700 dark:bg-[#131f24] dark:text-white"
                        : "border-slate-200 bg-white text-neutral-800 dark:border-slate-700 dark:bg-[#131f24] dark:text-white"
                  )}
                >
                  <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
                    {/* Left Column */}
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

                      {allLessonsDone ? (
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

                      {firstLesson && (
                        <div className="pt-1">
                          <Button
                            size="lg"
                            variant={isHighlight ? "primary" : "primaryOutline"}
                            className="w-full sm:w-auto sm:min-w-[230px]"
                            asChild
                          >
                            <Link href={`/lesson/${firstLesson.id}`}>
                              {allLessonsDone
                                ? lang === "ms"
                                  ? "ULANG KAJI BAB"
                                  : "REVIEW CHAPTER"
                                : lang === "ms"
                                  ? "MULA SOALAN BAB"
                                  : "CONTINUE CHAPTER"}
                            </Link>
                          </Button>
                        </div>
                      )}
                    </div>

                    {/* Right Column: Speech Bubble + Octopus Mascot */}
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

                  {/* Expandable One-by-One Chapter Questions Preview */}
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
