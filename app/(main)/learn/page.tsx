"use client";

import {
  ArrowLeft,
  BarChart3,
  Check,
  Crown,
  FileSpreadsheet,
  Heart,
  NotebookText,
  Sparkles,
  Star,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { MAX_HEARTS } from "@/constants";
import { calculateStudentAnalysis } from "@/lib/analysis";
import { t, UI_TEXT } from "@/lib/i18n";
import { getSubjectById } from "@/lib/spm-data";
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

  const subject = getSubjectById(activeSubjectId);
  const completedSet = new Set(completedLessonIds);

  const chapters =
    activeFormFilter === "all"
      ? subject.chapters
      : subject.chapters.filter((ch) => ch.form === activeFormFilter);

  const analysis = calculateStudentAnalysis(
    chapterAttempts,
    completedLessonIds,
    drillAttempts
  );

  const subjectAnalysis = analysis.subjectAnalyses.find(
    (s) => s.subject.id === subject.id
  );

  return (
    <div className="flex flex-col-reverse gap-8 px-4 pb-16 lg:flex-row-reverse lg:px-6">
      {/* Right Sticky Panel: Progress, Hearts, Analysis Snapshot */}
      <aside className="w-full shrink-0 space-y-5 lg:w-[340px]">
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
              {lang === "ms"
                ? "Isi Nyawa (50 XP)"
                : "Refill Hearts (50 XP)"}
            </Button>
          )}
        </div>

        {/* Live Student Readiness Box */}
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
            <Link href="/analysis">
              {t(UI_TEXT.quiz.viewAnalysis, lang)}
            </Link>
          </Button>
        </div>

        {/* Quick Actions: Predictions & MRSM/SBP */}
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

      {/* Main Learning Path */}
      <div className="flex-1">
        <div className="sticky top-0 z-20 mb-6 flex flex-wrap items-center justify-between gap-3 border-b-2 bg-white pb-3 pt-1">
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

          <div className="flex gap-1.5">
            {(["all", 4, 5] as const).map((f) => (
              <Button
                key={String(f)}
                size="sm"
                variant={activeFormFilter === f ? "secondary" : "ghost"}
                onClick={() => setActiveFormFilter(f)}
              >
                {f === "all"
                  ? t(UI_TEXT.subjectsPage.formAll, lang)
                  : f === 4
                    ? t(UI_TEXT.subjectsPage.form4, lang)
                    : t(UI_TEXT.subjectsPage.form5, lang)}
              </Button>
            ))}
          </div>
        </div>

        {/* Chapters & Duolingo Nodes */}
        <div className="space-y-10">
          {chapters.map((chapter, chIdx) => {
            const chAttempt = chapterAttempts[chapter.id];
            const masteryPct =
              chAttempt && chAttempt.total > 0
                ? Math.round((chAttempt.correct / chAttempt.total) * 100)
                : 0;

            return (
              <section key={chapter.id} className="space-y-6">
                <div
                  className={cn(
                    "flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5 text-white shadow-sm",
                    subject.accentColor
                  )}
                >
                  <div className="max-w-lg space-y-1">
                    <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-white/90">
                      <span>
                        {chapter.form === 4
                          ? t(UI_TEXT.subjectsPage.form4, lang)
                          : t(UI_TEXT.subjectsPage.form5, lang)}
                      </span>
                      <span>•</span>
                      <span>SPM {chapter.spmFrequency}</span>
                    </div>
                    <h2 className="text-xl font-extrabold">
                      {t(chapter.title, lang)}
                    </h2>
                    <p className="text-sm text-white/90">
                      {t(chapter.description, lang)}
                    </p>
                    {chAttempt && chAttempt.total > 0 && (
                      <p className="pt-1 text-xs font-bold text-white">
                        {t(UI_TEXT.learnPage.masteryPct, lang)}: {masteryPct}% (
                        {chAttempt.correct}/{chAttempt.total})
                      </p>
                    )}
                  </div>

                  {chapter.lessons[0] && (
                    <Button
                      size="lg"
                      variant="secondary"
                      className="border-2 border-b-4 active:border-b-2"
                      asChild
                    >
                      <Link href={`/lesson/${chapter.lessons[0].id}`}>
                        <NotebookText className="mr-2 h-5 w-5" />
                        {t(UI_TEXT.learnPage.continueBtn, lang)}
                      </Link>
                    </Button>
                  )}
                </div>

                {/* Duolingo Zig-Zag Nodes */}
                <div className="flex flex-col items-center gap-5 py-2">
                  {chapter.lessons.map((lesson, idx) => {
                    const isCompleted = completedSet.has(lesson.id);
                    const isCurrent = !isCompleted;
                    const offset =
                      idx % 2 === 0 ? 0 : idx % 4 === 1 ? -36 : 36;
                    const Icon = isCompleted
                      ? Check
                      : chIdx === chapters.length - 1
                        ? Crown
                        : Star;

                    return (
                      <Link
                        key={lesson.id}
                        href={`/lesson/${lesson.id}`}
                        className="group relative flex flex-col items-center"
                        style={{ transform: `translateX(${offset}px)` }}
                      >
                        {isCurrent && (
                          <div className="mb-2 animate-bounce rounded-xl border-2 bg-white px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-green-600 shadow-sm">
                            {t(UI_TEXT.learnPage.startBubble, lang)}
                          </div>
                        )}
                        <div
                          className={cn(
                            "flex h-[74px] w-[74px] items-center justify-center rounded-full border-b-8 transition group-hover:scale-105 active:translate-y-1",
                            isCompleted
                              ? "border-green-700 bg-green-500 text-white"
                              : "border-emerald-600 bg-emerald-500 text-white"
                          )}
                        >
                          <Icon className="h-9 w-9" />
                        </div>
                        <span className="mt-2 max-w-[180px] text-center text-xs font-bold text-neutral-700">
                          {t(lesson.title, lang)}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
