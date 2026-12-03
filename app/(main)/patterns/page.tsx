"use client";

import { useEffect, useState } from "react";

import {
  Check,
  FileText,
  Image as ImageIcon,
  Loader2,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { t } from "@/lib/i18n";
import { analyzeMultiplePapers } from "@/lib/paper-insights";
import { SPM_SUBJECTS } from "@/lib/spm-data";
import { SPM_PATTERNS_BY_SUBJECT, SPM_YEARS } from "@/lib/spm-patterns";
import { cn } from "@/lib/utils";
import { useExamkuStore, type CustomSchoolPaper } from "@/store/use-examku-store";

export default function PatternsPage() {
  const { lang, activeSubjectId, setActiveSubject, customPapers, mergeCustomPapers } =
    useExamkuStore();
  const [selectedSubject, setSelectedSubject] = useState(activeSubjectId);
  const [selectedPaperIds, setSelectedPaperIds] = useState<string[]>([]);
  const [isForecasting, setIsForecasting] = useState(false);
  const [forecastResult, setForecastResult] = useState<{
    engine: string;
    predictions: {
      topic: string;
      probabilityPct: number;
      reason: string;
      sampleQuestionStyle: string;
    }[];
    studyPlan: string[];
  } | null>(null);

  const runAiExamForecast = async () => {
    if (selectedPapers.length === 0 || isForecasting) return;
    setIsForecasting(true);
    try {
      const resp = await fetch("/api/exam-forecast", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lang,
          papers: selectedPapers.map((p) => ({
            title: p.title,
            questions: p.questions.map((q) => q.question),
          })),
        }),
      });
      if (resp.ok) {
        const data = (await resp.json()) as {
          ok?: boolean;
          engine: string;
          predictions: {
            topic: string;
            probabilityPct: number;
            reason: string;
            sampleQuestionStyle: string;
          }[];
          studyPlan: string[];
        };
        if (data.ok && Array.isArray(data.predictions)) {
          setForecastResult({
            engine: data.engine,
            predictions: data.predictions,
            studyPlan: data.studyPlan ?? [],
          });
        }
      }
    } catch {
      // ignore network failure
    } finally {
      setIsForecasting(false);
    }
  };

  useEffect(() => {
    let active = true;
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
  }, [mergeCustomPapers]);

  const readyPapers = customPapers.filter(
    (p) => (p.status ?? "ready") === "ready" && p.questions.length > 0
  );
  const selectedPapers = readyPapers.filter((p) =>
    selectedPaperIds.includes(p.id)
  );
  const multiInsights =
    selectedPapers.length > 0 ? analyzeMultiplePapers(selectedPapers) : null;

  const togglePaperSelection = (id: string) => {
    setSelectedPaperIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const subject =
    SPM_SUBJECTS.find((s) => s.id === selectedSubject) ?? SPM_SUBJECTS[0];
  const patterns = SPM_PATTERNS_BY_SUBJECT[subject.id] ?? [];

  return (
    <div className="mx-auto max-w-[980px] space-y-6 px-4 pb-16">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-extrabold text-neutral-800 dark:text-white">
            <TrendingUp className="h-7 w-7 text-indigo-600" />
            {lang === "ms"
              ? "Corak Kertas Peperiksaan (2019–2025 & Kertas Anda)"
              : "Exam Paper Patterns (SPM & Your Uploads)"}
          </h1>
          <p className="mt-1 text-sm text-neutral-500 dark:text-slate-400">
            {lang === "ms"
              ? "Lihat topik berulang setiap tahun dalam SPM atau pilih beberapa kertas muat naik untuk mengira corak & ramalan."
              : "Track recurring SPM topics or select multiple uploaded papers to calculate combined patterns & predictions."}
          </p>
        </div>
      </div>

      {/* Multi-Paper Perspective Selector */}
      {readyPapers.length > 0 && (
        <div className="space-y-2.5 rounded-2xl border-2 bg-white p-4 dark:border-slate-700 dark:bg-[#1b2b34]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-extrabold uppercase tracking-wide text-neutral-600 dark:text-slate-300">
              {lang === "ms"
                ? `Pilih Kertas Muat Naik untuk Matriks Corak & Ramalan (${selectedPapers.length} dipilih)`
                : `Select Uploaded Papers for Pattern Matrix & Prediction (${selectedPapers.length} selected)`}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setSelectedPaperIds(readyPapers.map((p) => p.id))}
                className="rounded-lg bg-indigo-50 px-2.5 py-1 text-[11px] font-extrabold text-indigo-700 hover:bg-indigo-100"
              >
                {lang === "ms" ? "Pilih Semua" : "Select All"}
              </button>
              {selectedPapers.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedPaperIds([])}
                  className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-extrabold text-neutral-600 hover:bg-slate-200"
                >
                  {lang === "ms" ? "Paparan SPM Rasmi" : "Back to Official SPM"}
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
                      ? "border-indigo-500 bg-indigo-50 text-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-200"
                      : "border-slate-200 bg-slate-50 text-neutral-600 hover:border-slate-300 dark:border-slate-700 dark:bg-[#131f24] dark:text-slate-300"
                  )}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    readOnly
                    className="h-3.5 w-3.5 accent-indigo-600"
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
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-indigo-200 bg-indigo-50/70 p-5 dark:border-indigo-900 dark:bg-[#1b2b34]">
            <div>
              <span className="rounded-full bg-indigo-600 px-2.5 py-0.5 text-[11px] font-extrabold text-white">
                {multiInsights.paperCount}{" "}
                {lang === "ms" ? "Kertas Digabungkan" : "Papers Combined"}
              </span>
              <h2 className="mt-2 text-xl font-extrabold text-neutral-800 dark:text-white">
                {selectedPapers.map((p) => p.title).join(" + ")}
              </h2>
              <p className="mt-1 text-xs font-medium text-indigo-900 dark:text-indigo-200">
                {multiInsights.topTopics.length > 0
                  ? lang === "ms"
                    ? `Ramalan Topik Paling Kerap Keluar: ${multiInsights.topTopics.map((x) => `${x.topic} (${x.paperAppearancePct}%)`).join(", ")}`
                    : `Predicted Most Likely Topics: ${multiInsights.topTopics.map((x) => `${x.topic} (${x.paperAppearancePct}%)`).join(", ")}`
                  : `${multiInsights.totalQuestions} questions analyzed`}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant="super"
                disabled={isForecasting}
                onClick={() => {
                  void runAiExamForecast();
                }}
                className="gap-1.5"
              >
                {isForecasting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="h-4 w-4" />
                )}
                {lang === "ms" ? "Ramalan Peperiksaan AI" : "AI Exam Forecast"}
              </Button>
              <Button variant="secondary" asChild>
                <Link href="/upload">
                  {lang === "ms" ? "Jawab di Kertas Sekolah" : "Practice in School Paper"}
                </Link>
              </Button>
            </div>
          </div>

          {forecastResult && (
            <div className="space-y-4 rounded-2xl border-2 border-purple-200 bg-purple-50/70 p-5 dark:border-purple-900 dark:bg-[#1b2b34]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="flex items-center gap-2 text-base font-extrabold text-purple-900 dark:text-purple-200">
                  <Sparkles className="h-5 w-5 text-purple-600" />
                  {lang === "ms"
                    ? "Ramalan Topik Peperiksaan Akan Datang"
                    : "Upcoming Exam Forecast (Core + Cycle Comeback)"}
                </h3>
                <span className="rounded-full bg-purple-600 px-2.5 py-0.5 text-[10px] font-extrabold text-white">
                  {forecastResult.engine === "gemini_forecast"
                    ? "Gemini AI Analysis"
                    : "Cycle Engine"}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {forecastResult.predictions.map((pred, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-purple-200 bg-white p-3.5 dark:border-slate-700 dark:bg-[#131f24]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-extrabold text-neutral-800 dark:text-white">
                        {pred.topic}
                      </span>
                      <span className="shrink-0 rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-extrabold text-emerald-700">
                        {pred.probabilityPct}%
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-neutral-600 dark:text-slate-300">
                      {pred.reason}
                    </p>
                    <p className="mt-1.5 text-[11px] font-bold text-indigo-600 dark:text-indigo-300">
                      {lang === "ms" ? "Gaya Soalan: " : "Likely Style: "}
                      {pred.sampleQuestionStyle}
                    </p>
                  </div>
                ))}
              </div>

              {forecastResult.studyPlan.length > 0 && (
                <div className="rounded-xl border border-purple-200 bg-white p-3.5 dark:border-slate-700 dark:bg-[#131f24]">
                  <p className="mb-1.5 text-xs font-extrabold uppercase text-purple-700 dark:text-purple-300">
                    {lang === "ms"
                      ? "Pelan Ulang Kaji Ringkas"
                      : "Recommended Study Priority"}
                  </p>
                  <ul className="space-y-1 text-xs font-medium text-neutral-700 dark:text-slate-200">
                    {forecastResult.studyPlan.map((step, idx) => (
                      <li key={idx}>• {step}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-2xl border-2 bg-white p-4 dark:border-slate-700 dark:bg-[#1b2b34]">
              <p className="text-[11px] font-extrabold uppercase text-neutral-500">
                {lang === "ms" ? "Konsep & Teori" : "Concept / Theory"}
              </p>
              <p className="mt-1.5 flex items-center gap-1.5 text-2xl font-extrabold text-indigo-600">
                <FileText className="h-5 w-5" />
                {multiInsights.conceptPct}%
              </p>
              <p className="text-xs text-neutral-500">
                {multiInsights.conceptQuestions} Qs
              </p>
            </div>

            <div className="rounded-2xl border-2 bg-white p-4 dark:border-slate-700 dark:bg-[#1b2b34]">
              <p className="text-[11px] font-extrabold uppercase text-neutral-500">
                {lang === "ms" ? "Rajah / Graf" : "Diagram / Visual"}
              </p>
              <p className="mt-1.5 flex items-center gap-1.5 text-2xl font-extrabold text-sky-600">
                <ImageIcon className="h-5 w-5" />
                {multiInsights.diagramPct}%
              </p>
              <p className="text-xs text-neutral-500">
                {multiInsights.diagramQuestions} Qs
              </p>
            </div>

            <div className="rounded-2xl border-2 bg-white p-4 dark:border-slate-700 dark:bg-[#1b2b34]">
              <p className="text-[11px] font-extrabold uppercase text-neutral-500">
                {lang === "ms" ? "Aplikasi / KBAT" : "Scenario / Applied"}
              </p>
              <p className="mt-1.5 text-2xl font-extrabold text-emerald-600">
                {multiInsights.applicationPct}%
              </p>
              <p className="text-xs text-neutral-500">
                {multiInsights.applicationQuestions} Qs
              </p>
            </div>

            <div className="rounded-2xl border-2 bg-white p-4 dark:border-slate-700 dark:bg-[#1b2b34]">
              <p className="text-[11px] font-extrabold uppercase text-neutral-500">
                {lang === "ms" ? "Pengiraan" : "Calculation"}
              </p>
              <p className="mt-1.5 text-2xl font-extrabold text-amber-600">
                {multiInsights.calculationPct}%
              </p>
              <p className="text-xs text-neutral-500">
                {multiInsights.calculationQuestions} Qs
              </p>
            </div>
          </div>

          {multiInsights.similarPairs.length > 0 && (
            <div className="space-y-3 rounded-2xl border-2 border-amber-200 bg-amber-50/60 p-5 dark:border-amber-900 dark:bg-[#1b2b34]">
              <h3 className="text-sm font-extrabold uppercase tracking-wide text-amber-900 dark:text-amber-300">
                {lang === "ms"
                  ? `Soalan Serupa / Berulang Dikesan (${multiInsights.similarPairs.length})`
                  : `Repeated / Similar Questions Found Across Papers (${multiInsights.similarPairs.length})`}
              </h3>
              <div className="space-y-2.5">
                {multiInsights.similarPairs.map((pair, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border bg-white p-3 text-xs dark:border-slate-700 dark:bg-[#131f24]"
                  >
                    <div className="mb-1 flex items-center justify-between font-extrabold text-amber-700 dark:text-amber-300">
                      <span>
                        {pair.paperATitle} (Q{pair.questionAIndex}) ↔{" "}
                        {pair.paperBTitle} (Q{pair.questionBIndex})
                      </span>
                      <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px]">
                        {pair.similarityPct}% match
                      </span>
                    </div>
                    <p className="line-clamp-2 text-neutral-700 dark:text-slate-200">
                      {pair.questionAText}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="overflow-x-auto rounded-2xl border-2 bg-white dark:border-slate-700 dark:bg-[#1b2b34]">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b-2 bg-slate-50 text-xs font-extrabold uppercase text-neutral-600 dark:border-slate-700 dark:bg-[#131f24] dark:text-slate-300">
                <tr>
                  <th className="p-4">
                    {lang === "ms" ? "Topik Berulang" : "Recurring Topic Pattern"}
                  </th>
                  {selectedPapers.map((p) => (
                    <th key={p.id} className="p-3 text-center">
                      <span className="line-clamp-1 max-w-[120px]" title={p.title}>
                        {p.title}
                      </span>
                    </th>
                  ))}
                  <th className="p-4 text-right">
                    {lang === "ms" ? "Kekerapan & Ramalan" : "Pattern %"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y dark:divide-slate-700">
                {multiInsights.topicRows.map((row) => (
                  <tr key={row.topic}>
                    <td className="p-4 font-extrabold text-neutral-800 dark:text-white">
                      {row.topic}
                      <p className="mt-0.5 text-[11px] font-semibold text-neutral-500">
                        {row.totalCount} Qs ({row.questionPct}% of total)
                      </p>
                      <Progress value={row.paperAppearancePct} className="mt-1.5 h-1.5 w-44" />
                    </td>
                    {selectedPapers.map((p) => {
                      const hit = row.papersAppearedIds.includes(p.id);
                      return (
                        <td key={p.id} className="p-3 text-center">
                          {hit ? (
                            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-green-100 text-green-700">
                              <Check className="h-4 w-4 stroke-[3]" />
                            </span>
                          ) : (
                            <span className="text-neutral-300">—</span>
                          )}
                        </td>
                      );
                    })}
                    <td className="p-4 text-right">
                      <div className="flex flex-col items-end gap-1">
                        <span
                          className={cn(
                            "rounded-full px-2.5 py-1 text-xs font-extrabold",
                            row.paperAppearancePct >= 66
                              ? "bg-emerald-100 text-emerald-700"
                              : "bg-amber-100 text-amber-700"
                          )}
                        >
                          {row.paperAppearancePct}% ({row.papersAppearedIds.length}/
                          {multiInsights.paperCount})
                        </span>
                        {row.cycleStatus === "core" ? (
                          <span className="text-[10px] font-extrabold text-emerald-600">
                            🔥 {lang === "ms" ? "Topik Teras" : "Core Topic"}
                          </span>
                        ) : row.cycleStatus === "overdue" ? (
                          <span className="text-[10px] font-extrabold text-rose-600">
                            ⏰ {lang === "ms" ? "Kitaran Comeback" : "Overdue Comeback"}
                          </span>
                        ) : null}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <>

      {/* Subject Pills */}
      <div className="flex flex-wrap gap-2">
        {SPM_SUBJECTS.map((sub) => (
          <Button
            key={sub.id}
            size="sm"
            variant={selectedSubject === sub.id ? "secondary" : "primaryOutline"}
            onClick={() => {
              setSelectedSubject(sub.id);
              setActiveSubject(sub.id);
            }}
          >
            <span className="mr-1.5">{sub.emoji}</span>
            {t(sub.shortTitle, lang)}
          </Button>
        ))}
      </div>

      {/* Pattern Matrix Table */}
      <div className="overflow-x-auto rounded-2xl border-2 bg-white">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead className="border-b-2 bg-slate-50 text-xs font-extrabold uppercase text-neutral-600">
            <tr>
              <th className="p-4">
                {lang === "ms" ? "Topik & Bahagian" : "Topic & Paper Section"}
              </th>
              <th className="p-3 text-center">Form</th>
              {SPM_YEARS.map((yr) => (
                <th key={yr} className="p-3 text-center">
                  {yr}
                </th>
              ))}
              <th className="p-3 text-center">
                {lang === "ms" ? "Kekerapan" : "Pattern %"}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {patterns.map((pat) => {
              const pct = Math.round(
                (pat.yearsAppeared.length / SPM_YEARS.length) * 100
              );

              return (
                <tr key={pat.topicId} className="hover:bg-slate-50/70">
                  <td className="p-4">
                    <p className="font-extrabold text-neutral-800">
                      {t(pat.topicName, lang)}
                    </p>
                    <p className="text-xs font-semibold text-indigo-600">
                      {t(pat.paperSection, lang)}
                    </p>
                    <p className="mt-1 text-xs text-neutral-500">
                      {t(pat.repeatedPatternNote, lang)}
                    </p>
                  </td>
                  <td className="p-3 text-center">
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-bold">
                      F{pat.form}
                    </span>
                  </td>
                  {SPM_YEARS.map((yr) => {
                    const hit = pat.yearsAppeared.includes(yr);
                    return (
                      <td key={yr} className="p-3 text-center">
                        {hit ? (
                          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-green-100 text-green-700">
                            <Check className="h-4 w-4 stroke-[3]" />
                          </span>
                        ) : (
                          <span className="text-neutral-300">—</span>
                        )}
                      </td>
                    );
                  })}
                  <td className="p-3 text-center">
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-1 text-xs font-extrabold",
                        pct >= 85
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-amber-100 text-amber-700"
                      )}
                    >
                      {pct}% ({pat.yearsAppeared.length}/{SPM_YEARS.length})
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
        </>
      )}
    </div>
  );
}
