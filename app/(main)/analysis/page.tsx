"use client";

import { useEffect, useState } from "react";

import {
  AlertTriangle,
  Award,
  BarChart3,
  BookCheck,
  Calculator,
  CheckCircle2,
  Cpu,
  FileText,
} from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { calculateStudentAnalysis } from "@/lib/analysis";
import { t, UI_TEXT } from "@/lib/i18n";
import { computeMlStudentProjection } from "@/lib/ml-predictor";
import { analyzeMultiplePapers } from "@/lib/paper-insights";
import { cn } from "@/lib/utils";
import { useExamkuStore, type CustomSchoolPaper } from "@/store/use-examku-store";

export default function AnalysisPage() {
  const {
    lang,
    chapterAttempts,
    completedLessonIds,
    drillAttempts,
    customPapers,
    mergeCustomPapers,
    hydrateProgressFromServer,
    setActiveSubject,
  } = useExamkuStore();

  const [selectedPaperIds, setSelectedPaperIds] = useState<string[]>([]);

  useEffect(() => {
    let active = true;
    void hydrateProgressFromServer();
    fetch("/api/school-papers")
      .then((r) => (r.ok ? r.json() : null))
      .then((json: { signedIn?: boolean; papers?: CustomSchoolPaper[] } | null) => {
        if (active && json?.signedIn && Array.isArray(json.papers)) {
          mergeCustomPapers(json.papers);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [hydrateProgressFromServer, mergeCustomPapers]);

  const readyPapers = customPapers.filter(
    (p) => (p.status ?? "ready") === "ready" && p.questions.length > 0
  );
  const selectedPapers = readyPapers.filter((p) =>
    selectedPaperIds.includes(p.id)
  );
  const multiInsights =
    selectedPapers.length > 0
      ? analyzeMultiplePapers(selectedPapers, drillAttempts)
      : null;

  const togglePaperSelection = (id: string) => {
    setSelectedPaperIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const report = calculateStudentAnalysis(
    chapterAttempts,
    completedLessonIds,
    drillAttempts
  );
  const mlProjection = computeMlStudentProjection(report);

  return (
    <div className="mx-auto max-w-[960px] space-y-6 px-4 pb-16">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-extrabold text-neutral-800 dark:text-white">
            <BarChart3 className="h-7 w-7 text-emerald-600" />
            {t(UI_TEXT.analysis.title, lang)}
          </h1>
          <p className="mt-1 text-sm text-neutral-500 dark:text-slate-400">
            {t(UI_TEXT.analysis.subtitle, lang)}
          </p>
        </div>
      </div>

      {/* Multi-Paper Perspective Selector */}
      {readyPapers.length > 0 && (
        <div className="space-y-2.5 rounded-2xl border-2 bg-white p-4 dark:border-slate-700 dark:bg-[#1b2b34]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-extrabold uppercase tracking-wide text-neutral-600 dark:text-slate-300">
              {lang === "ms"
                ? `Pilih Kertas Muat Naik untuk Pengiraan & Ramalan (${selectedPapers.length} dipilih)`
                : `Select Uploaded Papers for Combined Calculation & Prediction (${selectedPapers.length} selected)`}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setSelectedPaperIds(readyPapers.map((p) => p.id))}
                className="rounded-lg bg-emerald-50 px-2.5 py-1 text-[11px] font-extrabold text-emerald-700 hover:bg-emerald-100"
              >
                {lang === "ms" ? "Pilih Semua" : "Select All"}
              </button>
              {selectedPapers.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedPaperIds([])}
                  className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-extrabold text-neutral-600 hover:bg-slate-200"
                >
                  {lang === "ms" ? "Paparan SPM Keseluruhan" : "Back to Overall SPM"}
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {readyPapers.map((p) => {
              const checked = selectedPaperIds.includes(p.id);
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => togglePaperSelection(p.id)}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-xl border-2 px-3 py-1.5 text-xs font-bold transition",
                    checked
                      ? "border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200"
                      : "border-slate-200 bg-slate-50 text-neutral-600 hover:border-slate-300 dark:border-slate-700 dark:bg-[#131f24] dark:text-slate-300"
                  )}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    readOnly
                    className="h-3.5 w-3.5 accent-emerald-600"
                  />
                  <span>{p.title}</span>
                  <span className="rounded bg-white/80 px-1.5 py-0.5 text-[10px] font-extrabold text-neutral-500 dark:bg-slate-800">
                    {p.questions.length} Qs
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {selectedPapers.length > 0 && multiInsights ? (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-emerald-200 bg-emerald-50/70 p-5 dark:border-emerald-900 dark:bg-[#1b2b34]">
            <div>
              <span className="rounded-full bg-emerald-600 px-2.5 py-0.5 text-[11px] font-extrabold text-white">
                {lang === "ms"
                  ? `Penjejak Kajian • ${multiInsights.paperCount} Kertas`
                  : `Study Tracker • ${multiInsights.paperCount} Papers`}
              </span>
              <h2 className="mt-2 text-xl font-extrabold text-neutral-800 dark:text-white">
                {selectedPapers.map((p) => p.title).join(" + ")}
              </h2>
              <p className="mt-1 text-xs font-medium text-neutral-600 dark:text-slate-300">
                {multiInsights.attemptedPapersCount === multiInsights.paperCount
                  ? lang === "ms"
                    ? "Semua kertas dipilih telah dijawab! Teruskan ulang kaji untuk skor A+."
                    : "All selected papers practiced! Review weak questions to aim for A+."
                  : lang === "ms"
                    ? `Anda telah menjawab ${multiInsights.attemptedPapersCount} daripada ${multiInsights.paperCount} kertas dipilih.`
                    : `You have practiced ${multiInsights.attemptedPapersCount} of ${multiInsights.paperCount} selected papers.`}
              </p>
            </div>
            <Button variant="secondary" asChild>
              <Link href="/upload">
                {lang === "ms" ? "Jawab di Kertas Sekolah" : "Practice in School Paper"}
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border-2 bg-white p-5 dark:border-slate-700 dark:bg-[#1b2b34]">
              <p className="text-xs font-extrabold uppercase text-neutral-500">
                {lang === "ms" ? "Kertas Selesai" : "Papers Studied"}
              </p>
              <p className="mt-2 flex items-center gap-2 text-3xl font-extrabold text-sky-600">
                <BookCheck className="h-6 w-6" />
                {multiInsights.attemptedPapersCount} / {multiInsights.paperCount}
              </p>
              <Progress
                value={Math.round(
                  (multiInsights.attemptedPapersCount /
                    Math.max(1, multiInsights.paperCount)) *
                    100
                )}
                className="mt-3 h-2"
              />
            </div>

            <div className="rounded-2xl border-2 bg-white p-5 dark:border-slate-700 dark:bg-[#1b2b34]">
              <p className="text-xs font-extrabold uppercase text-neutral-500">
                {lang === "ms" ? "Ketepatan Gabungan" : "Combined Accuracy"}
              </p>
              <p className="mt-2 text-3xl font-extrabold text-emerald-600">
                {multiInsights.combinedAccuracyPct !== null
                  ? `${multiInsights.combinedAccuracyPct}%`
                  : "—"}
              </p>
              <p className="mt-1 text-xs text-neutral-500">
                {multiInsights.attemptedTotal > 0
                  ? `${multiInsights.attemptedCorrect} / ${multiInsights.attemptedTotal} ${lang === "ms" ? "betul" : "correct"}`
                  : lang === "ms"
                    ? "Belum dijawab lagi"
                    : "Not attempted yet"}
              </p>
            </div>

            <div className="rounded-2xl border-2 bg-white p-5 dark:border-slate-700 dark:bg-[#1b2b34]">
              <p className="text-xs font-extrabold uppercase text-neutral-500">
                {lang === "ms" ? "Ramalan Gred" : "Predicted Grade"}
              </p>
              <p className="mt-2 flex items-center gap-2 text-3xl font-extrabold text-indigo-600">
                <Award className="h-6 w-6" />
                {multiInsights.predictedGrade}
              </p>
              <p className="mt-1 text-xs text-neutral-500">
                {lang === "ms" ? "Berdasarkan markah anda" : "Based on your scores"}
              </p>
            </div>

            <div className="rounded-2xl border-2 bg-white p-5 dark:border-slate-700 dark:bg-[#1b2b34]">
              <p className="text-xs font-extrabold uppercase text-neutral-500">
                {lang === "ms" ? "Jumlah Soalan" : "Total Questions"}
              </p>
              <p className="mt-2 flex items-center gap-2 text-3xl font-extrabold text-amber-600">
                <FileText className="h-6 w-6" />
                {multiInsights.totalQuestions}
              </p>
              <p className="mt-1 text-xs text-neutral-500">
                {lang === "ms" ? "Dalam kertas dipilih" : "Across selected papers"}
              </p>
            </div>
          </div>

          <div className="space-y-3 rounded-2xl border-2 bg-white p-5 dark:border-slate-700 dark:bg-[#1b2b34]">
            <h3 className="text-base font-extrabold text-neutral-800 dark:text-white">
              {lang === "ms"
                ? "Prestasi & Kemajuan Mengikut Kertas"
                : "Your Study Progress by Paper"}
            </h3>
            <div className="divide-y dark:divide-slate-700">
              {selectedPapers.map((paper) => {
                const attempt = drillAttempts[paper.id];
                const pct =
                  attempt && attempt.total > 0
                    ? Math.round((attempt.correct / attempt.total) * 100)
                    : null;

                return (
                  <div
                    key={paper.id}
                    className="flex flex-col justify-between gap-3 py-3 sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="truncate font-extrabold text-neutral-800 dark:text-white">
                          {paper.title}
                        </span>
                        <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-neutral-600 dark:bg-slate-800 dark:text-slate-300">
                          {paper.questions.length} Qs
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Progress value={pct ?? 0} className="h-2 max-w-xs" />
                        <span className="text-xs font-bold text-neutral-500">
                          {pct !== null
                            ? `${attempt!.correct}/${attempt!.total} (${pct}%)`
                            : lang === "ms"
                              ? "Belum dijawab"
                              : "Not started"}
                        </span>
                      </div>
                    </div>
                    <Button size="sm" variant="primaryOutline" asChild>
                      <Link href="/upload">
                        {pct !== null
                          ? lang === "ms"
                            ? "Ulang Kaji"
                            : "Review"
                          : lang === "ms"
                            ? "Mula Belajar"
                            : "Study Now"}
                      </Link>
                    </Button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <>

      {report.totalAttempted === 0 && (
        <div className="rounded-xl border-2 border-amber-200 bg-amber-50 p-4 text-sm font-medium text-amber-900">
          {t(UI_TEXT.analysis.noAttemptsYet, lang)}
        </div>
      )}

      {/* Top KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border-2 border-emerald-300 bg-emerald-50 p-5">
          <p className="text-xs font-extrabold uppercase text-emerald-700">
            {t(UI_TEXT.analysis.overallReadiness, lang)}
          </p>
          <p className="mt-2 text-4xl font-extrabold text-emerald-600">
            {report.overallReadinessPct}%
          </p>
          <Progress value={report.overallReadinessPct} className="mt-3 h-2" />
        </div>

        <div className="rounded-2xl border-2 border-indigo-200 bg-indigo-50 p-5">
          <p className="text-xs font-extrabold uppercase text-indigo-700">
            {t(UI_TEXT.analysis.projectedGrade, lang)}
          </p>
          <div className="mt-2 flex items-center gap-2">
            <Award className="h-8 w-8 text-indigo-600" />
            <span className="text-4xl font-extrabold text-indigo-700">
              {report.projectedGrade}
            </span>
          </div>
          <p className="mt-2 text-xs text-indigo-600">SPM KSSM Scale</p>
        </div>

        <div className="rounded-2xl border-2 border-sky-200 bg-sky-50 p-5">
          <p className="text-xs font-extrabold uppercase text-sky-700">
            {t(UI_TEXT.analysis.accuracyRate, lang)}
          </p>
          <p className="mt-2 text-4xl font-extrabold text-sky-600">
            {report.overallAccuracyPct}%
          </p>
          <p className="mt-2 text-xs text-sky-700">
            {report.totalCorrect} / {report.totalAttempted}{" "}
            {lang === "ms" ? "betul" : "correct"}
          </p>
        </div>

        <div className="rounded-2xl border-2 border-amber-200 bg-amber-50 p-5">
          <p className="text-xs font-extrabold uppercase text-amber-700">
            {t(UI_TEXT.analysis.chapterCoverage, lang)}
          </p>
          <p className="mt-2 text-4xl font-extrabold text-amber-600">
            {report.overallCoveragePct}%
          </p>
          <p className="mt-2 text-xs text-amber-700">
            {report.completedChaptersCount} / {report.totalChaptersCount}{" "}
            {t(UI_TEXT.subjectsPage.chaptersCount, lang)}
          </p>
        </div>
      </div>

      {/* Formula Box */}
      <div className="rounded-xl border-2 bg-slate-50 p-4">
        <div className="flex items-center gap-2 text-sm font-extrabold text-neutral-800">
          <Calculator className="h-4 w-4 text-green-600" />
          {t(UI_TEXT.analysis.formulaTitle, lang)}
        </div>
        <p className="mt-1 text-xs font-medium text-neutral-600">
          {t(UI_TEXT.analysis.formulaDesc, lang)}
        </p>
      </div>

      {/* Subject Mastery Breakdown */}
      <div className="space-y-3 rounded-2xl border-2 bg-white p-5">
        <h2 className="flex items-center gap-2 text-lg font-extrabold text-neutral-800">
          <BookCheck className="h-5 w-5 text-green-600" />
          {t(UI_TEXT.analysis.subjectBreakdown, lang)}
        </h2>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {report.subjectAnalyses.map((item) => (
            <div
              key={item.subject.id}
              className="flex flex-col justify-between rounded-xl border p-4"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="text-xl">{item.subject.emoji}</span>
                  <div>
                    <p className="text-sm font-extrabold text-neutral-800">
                      {t(item.subject.title, lang)}
                    </p>
                    <p className="text-xs text-neutral-500">
                      {item.totalCorrect}/{item.totalQuestionsAttempted}{" "}
                      {lang === "ms" ? "soalan" : "questions"} •{" "}
                      {item.completedChapters}/{item.totalChapters}{" "}
                      {t(UI_TEXT.subjectsPage.chaptersCount, lang)}
                    </p>
                  </div>
                </div>
                <span
                  className={cn(
                    "rounded-lg px-2.5 py-1 text-xs font-extrabold",
                    item.readinessPct >= 80
                      ? "bg-green-100 text-green-700"
                      : item.readinessPct >= 50
                        ? "bg-amber-100 text-amber-700"
                        : "bg-slate-100 text-slate-700"
                  )}
                >
                  {item.readinessPct}% ({item.grade})
                </span>
              </div>

              <Progress value={item.readinessPct} className="mt-3 h-2" />

              <div className="mt-3 flex justify-end">
                <Button
                  size="sm"
                  variant="ghost"
                  className="text-xs text-green-700"
                  asChild
                  onClick={() => setActiveSubject(item.subject.id)}
                >
                  <Link href="/learn">
                    {lang === "ms" ? "Latih Subjek Ini →" : "Practice Subject →"}
                  </Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Weak vs Strong Topics */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-2xl border-2 border-rose-200 bg-rose-50/40 p-5">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-extrabold text-rose-700">
            <AlertTriangle className="h-4 w-4" />
            {t(UI_TEXT.analysis.weakTopics, lang)}
          </h3>
          {report.weakChapters.length === 0 ? (
            <p className="text-xs text-neutral-500">
              {lang === "ms"
                ? "Tiada bab lemah dikesan lagi. Teruskan menjawab!"
                : "No weak chapters detected yet. Keep practicing!"}
            </p>
          ) : (
            <ul className="space-y-2">
              {report.weakChapters.map((w) => (
                <li
                  key={w.chapter.id}
                  className="flex items-center justify-between rounded-lg border border-rose-200 bg-white px-3 py-2 text-xs"
                >
                  <span className="font-bold text-neutral-700">
                    {t(w.subject.shortTitle, lang)} (F{w.chapter.form}):{" "}
                    {t(w.chapter.title, lang)}
                  </span>
                  <span className="font-extrabold text-rose-600">
                    {w.accuracyPct}%
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-2xl border-2 border-green-200 bg-green-50/40 p-5">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-extrabold text-green-700">
            <CheckCircle2 className="h-4 w-4" />
            {t(UI_TEXT.analysis.strongTopics, lang)}
          </h3>
          {report.strongChapters.length === 0 ? (
            <p className="text-xs text-neutral-500">
              {lang === "ms"
                ? "Capai >= 80% dalam mana-mana bab untuk tersenarai di sini."
                : "Score >= 80% on any chapter to unlock strong topics here."}
            </p>
          ) : (
            <ul className="space-y-2">
              {report.strongChapters.map((s) => (
                <li
                  key={s.chapter.id}
                  className="flex items-center justify-between rounded-lg border border-green-200 bg-white px-3 py-2 text-xs"
                >
                  <span className="font-bold text-neutral-700">
                    {t(s.subject.shortTitle, lang)} (F{s.chapter.form}):{" "}
                    {t(s.chapter.title, lang)}
                  </span>
                  <span className="font-extrabold text-green-600">
                    {s.accuracyPct}%
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Machine Learning SPM Exam Predictor */}
      <div className="rounded-2xl border-2 border-indigo-200 bg-gradient-to-br from-indigo-50 via-white to-sky-50 p-5 dark:border-indigo-900 dark:from-[#16242f] dark:to-[#182c3a]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-extrabold text-indigo-800 dark:text-indigo-300">
              <Cpu className="h-5 w-5" />
              {lang === "ms"
                ? "Model Machine Learning • Ramalan Gred Sebenar SPM"
                : "Machine Learning Engine • Actual SPM Grade Predictor"}
            </h2>
            <p className="mt-0.5 text-xs text-neutral-600 dark:text-slate-300">
              {t(mlProjection.gradeBandLabel, lang)}
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-xl border-2 border-indigo-300 bg-white px-4 py-2 dark:border-indigo-700 dark:bg-slate-900">
            <span className="text-xs font-bold uppercase text-neutral-500">
              {lang === "ms" ? "Ramalan ML:" : "ML Predicted:"}
            </span>
            <span className="text-xl font-extrabold text-indigo-700 dark:text-indigo-300">
              {mlProjection.hasModelData
                ? `${mlProjection.predictedSpmScorePct}% (${mlProjection.predictedSpmGrade})`
                : "—"}
            </span>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-indigo-100 bg-white/80 p-3 dark:border-slate-700 dark:bg-slate-900/60">
            <p className="text-[11px] font-bold uppercase text-neutral-500">
              {lang === "ms" ? "Berat Ketepatan" : "Accuracy Weight"}
            </p>
            <p className="text-lg font-extrabold text-neutral-800 dark:text-white">
              {mlProjection.featureWeights.accuracyWeight}%
            </p>
          </div>
          <div className="rounded-xl border border-indigo-100 bg-white/80 p-3 dark:border-slate-700 dark:bg-slate-900/60">
            <p className="text-[11px] font-bold uppercase text-neutral-500">
              {lang === "ms" ? "Berat Liputan Bab" : "Coverage Weight"}
            </p>
            <p className="text-lg font-extrabold text-neutral-800 dark:text-white">
              {mlProjection.featureWeights.coverageWeight}%
            </p>
          </div>
          <div className="rounded-xl border border-indigo-100 bg-white/80 p-3 dark:border-slate-700 dark:bg-slate-900/60">
            <p className="text-[11px] font-bold uppercase text-neutral-500">
              {lang === "ms" ? "Berat Kertas & KBAT" : "Past/KBAT Weight"}
            </p>
            <p className="text-lg font-extrabold text-neutral-800 dark:text-white">
              {mlProjection.featureWeights.kbatWeight}%
            </p>
          </div>
          <div className="rounded-xl border border-indigo-100 bg-white/80 p-3 dark:border-slate-700 dark:bg-slate-900/60">
            <p className="text-[11px] font-bold uppercase text-neutral-500">
              {lang === "ms" ? "Keyakinan Model" : "Model Confidence"}
            </p>
            <p className="text-lg font-extrabold text-indigo-600 dark:text-indigo-300">
              {mlProjection.hasModelData
                ? `${mlProjection.confidencePct}% (±${mlProjection.marginPct}%)`
                : "—"}
            </p>
          </div>
        </div>

        <p className="mt-3 rounded-xl border border-indigo-200 bg-indigo-50/70 px-3 py-2 text-xs font-bold text-indigo-900 dark:border-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-200">
          {t(mlProjection.recommendedFocus, lang)}
        </p>
      </div>
        </>
      )}
    </div>
  );
}
