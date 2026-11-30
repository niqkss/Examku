"use client";

import { useState } from "react";

import { Eye, EyeOff, Play, Sparkles, TrendingUp } from "lucide-react";
import Link from "next/link";

import { SpmQuizRunner } from "@/components/spm-quiz-runner";
import { Button } from "@/components/ui/button";
import { t } from "@/lib/i18n";
import { SPM_SUBJECTS } from "@/lib/spm-data";
import { SPM_PREDICTIONS } from "@/lib/spm-patterns";
import { useExamkuStore } from "@/store/use-examku-store";

export default function PredictionsPage() {
  const { lang } = useExamkuStore();
  const [filterSubject, setFilterSubject] = useState<string>("all");
  const [revealedSchemes, setRevealedSchemes] = useState<Record<string, boolean>>(
    {}
  );
  const [activeDrillSubject, setActiveDrillSubject] = useState<string | null>(
    null
  );

  const visiblePredictions =
    filterSubject === "all"
      ? SPM_PREDICTIONS
      : SPM_PREDICTIONS.filter((p) => p.subjectId === filterSubject);

  if (activeDrillSubject) {
    const drillItems = (
      activeDrillSubject === "all"
        ? SPM_PREDICTIONS
        : SPM_PREDICTIONS.filter((p) => p.subjectId === activeDrillSubject)
    ).map((p) => ({
      id: p.id,
      type: "KBAT" as const,
      yearTag: `${p.probabilityPct}% Predicted`,
      question: p.question,
      options: p.options,
      explanation: p.markingScheme,
    }));

    return (
      <SpmQuizRunner
        title={{
          en: "SPM Prediction Drill",
          ms: "Latih Tubi Soalan Ramalan SPM",
        }}
        subjectId={
          activeDrillSubject === "all" ? "sejarah" : activeDrillSubject
        }
        lessonId={`pred-${activeDrillSubject}`}
        drillKind="prediction"
        questions={drillItems}
        backHref="/predictions"
        onFinishCustom={() => setActiveDrillSubject(null)}
      />
    );
  }

  return (
    <div className="mx-auto max-w-[960px] space-y-6 px-4 pb-16">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-extrabold text-neutral-800">
            <Sparkles className="h-7 w-7 text-amber-500" />
            {lang === "ms"
              ? "Ramalan Soalan Peperiksaan SPM"
              : "SPM Exam Prediction Questions"}
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            {lang === "ms"
              ? "Dijana daripada analisis corak kertas SPM 2019–2025 serta percubaan MRSM & SBP."
              : "Curated from 2019–2025 SPM past-year topic patterns and MRSM/SBP trial focus areas."}
          </p>
        </div>

        <div className="flex gap-2">
          <Button variant="primaryOutline" size="sm" asChild className="gap-1.5">
            <Link href="/patterns">
              <TrendingUp className="h-4 w-4" />
              {lang === "ms" ? "Corak Tahun Lepas" : "View Patterns"}
            </Link>
          </Button>
          <Button
            variant="secondary"
            size="sm"
            className="gap-1.5"
            onClick={() => setActiveDrillSubject(filterSubject)}
          >
            <Play className="h-4 w-4" />
            {lang === "ms" ? "Mula Kuiz Ramalan" : "Practice Predictions"}
          </Button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap gap-2">
        <Button
          size="sm"
          variant={filterSubject === "all" ? "secondary" : "primaryOutline"}
          onClick={() => setFilterSubject("all")}
        >
          {lang === "ms" ? "Semua Subjek" : "All Subjects"}
        </Button>
        {SPM_SUBJECTS.map((sub) => (
          <Button
            key={sub.id}
            size="sm"
            variant={filterSubject === sub.id ? "secondary" : "primaryOutline"}
            onClick={() => setFilterSubject(sub.id)}
          >
            {sub.emoji} {t(sub.shortTitle, lang)}
          </Button>
        ))}
      </div>

      {/* Prediction Cards */}
      <div className="space-y-4">
        {visiblePredictions.map((pred) => {
          const subject = SPM_SUBJECTS.find((s) => s.id === pred.subjectId);
          const isRevealed = !!revealedSchemes[pred.id];

          return (
            <div
              key={pred.id}
              className="rounded-2xl border-2 bg-white p-5 shadow-sm"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-extrabold text-neutral-700">
                    {subject?.emoji} {subject ? t(subject.shortTitle, lang) : ""} • Form {pred.form}
                  </span>
                  <span className="rounded-md bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700">
                    {pred.paperType}
                  </span>
                </div>

                <span className="rounded-full border border-amber-300 bg-amber-100 px-3 py-1 text-xs font-extrabold text-amber-800">
                  {pred.probabilityPct}%{" "}
                  {lang === "ms" ? "Kebarangkalian" : "Probability"}
                </span>
              </div>

              <p className="text-base font-bold text-neutral-800">
                {t(pred.question, lang)}
              </p>

              <p className="mt-2 text-xs font-medium text-emerald-700">
                📊 {t(pred.patternBasis, lang)}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <Button
                  size="sm"
                  variant="primaryOutline"
                  onClick={() =>
                    setRevealedSchemes((prev) => ({
                      ...prev,
                      [pred.id]: !prev[pred.id],
                    }))
                  }
                >
                  {isRevealed ? (
                    <>
                      <EyeOff className="mr-1.5 h-4 w-4" />
                      {lang === "ms" ? "Sembunyi Skema" : "Hide Answer Scheme"}
                    </>
                  ) : (
                    <>
                      <Eye className="mr-1.5 h-4 w-4" />
                      {lang === "ms" ? "Lihat Skema Jawapan" : "View Marking Scheme"}
                    </>
                  )}
                </Button>

                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => setActiveDrillSubject(pred.subjectId)}
                >
                  <Play className="mr-1.5 h-4 w-4" />
                  {lang === "ms" ? "Jawab Dalam Kuiz" : "Quiz Mode"}
                </Button>
              </div>

              {isRevealed && (
                <div className="mt-3 rounded-xl border border-green-200 bg-green-50 p-3 text-xs text-green-900">
                  <p className="font-extrabold">
                    {lang === "ms" ? "Jawapan & Skema:" : "Answer & Marking Scheme:"}
                  </p>
                  <p className="mt-1 font-bold">
                    ✓{" "}
                    {t(
                      pred.options.find((o) => o.correct)?.text ?? "",
                      lang
                    )}
                  </p>
                  <p className="mt-1 text-green-800">
                    {t(pred.markingScheme, lang)}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
