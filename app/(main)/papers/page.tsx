"use client";

import { useState } from "react";

import { Clock, FileSpreadsheet, Play } from "lucide-react";

import { SpmQuizRunner } from "@/components/spm-quiz-runner";
import { Button } from "@/components/ui/button";
import { t } from "@/lib/i18n";
import { SPM_SUBJECTS } from "@/lib/spm-data";
import { EXTRA_TRIAL_PAPERS, type ExtraTrialPaper } from "@/lib/spm-papers";
import { cn } from "@/lib/utils";
import { useExamkuStore } from "@/store/use-examku-store";

export default function PapersPage() {
  const { lang } = useExamkuStore();
  const [sourceFilter, setSourceFilter] = useState<"ALL" | "MRSM" | "SBP">(
    "ALL"
  );
  const [activePaper, setActivePaper] = useState<ExtraTrialPaper | null>(null);

  if (activePaper) {
    return (
      <SpmQuizRunner
        title={activePaper.title}
        subjectId={activePaper.subjectId}
        form={activePaper.form}
        lessonId={activePaper.id}
        drillKind={activePaper.source === "MRSM" ? "mrsm" : "sbp"}
        questions={activePaper.questions}
        backHref="/papers"
        onFinishCustom={() => setActivePaper(null)}
      />
    );
  }

  const papers =
    sourceFilter === "ALL"
      ? EXTRA_TRIAL_PAPERS
      : EXTRA_TRIAL_PAPERS.filter((p) => p.source === sourceFilter);

  return (
    <div className="mx-auto max-w-[960px] space-y-6 px-4 pb-16">
      <div>
        <h1 className="flex items-center gap-2 text-2xl font-extrabold text-neutral-800">
          <FileSpreadsheet className="h-7 w-7 text-purple-600" />
          {lang === "ms"
            ? "Kertas Percubaan Ekstra MRSM & SBP"
            : "Extra Trial Exam Papers by MRSM & SBP"}
        </h1>
        <p className="mt-1 text-sm text-neutral-500">
          {lang === "ms"
            ? "Latih soalan beraras tinggi (KBAT) daripada koleksi kertas percubaan MRSM dan SBP."
            : "Challenge yourself with high-standard KBAT trial papers from MRSM & SBP schools."}
        </p>
      </div>

      {/* Source Filter */}
      <div className="flex gap-2">
        {(["ALL", "MRSM", "SBP"] as const).map((src) => (
          <Button
            key={src}
            size="sm"
            variant={sourceFilter === src ? "secondary" : "primaryOutline"}
            onClick={() => setSourceFilter(src)}
          >
            {src === "ALL"
              ? lang === "ms"
                ? "Semua (MRSM + SBP)"
                : "All (MRSM + SBP)"
              : src}
          </Button>
        ))}
      </div>

      {/* Papers Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {papers.map((paper) => {
          const subject = SPM_SUBJECTS.find((s) => s.id === paper.subjectId);

          return (
            <div
              key={paper.id}
              className="flex flex-col justify-between rounded-2xl border-2 bg-white p-5 shadow-sm"
            >
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span
                    className={cn(
                      "rounded-full border px-3 py-0.5 text-xs font-extrabold",
                      paper.source === "MRSM"
                        ? "border-purple-300 bg-purple-100 text-purple-800"
                        : "border-sky-300 bg-sky-100 text-sky-800"
                    )}
                  >
                    {paper.source} • {paper.year}
                  </span>
                  <span className="text-xs font-bold text-neutral-500">
                    Form {paper.form} • {subject ? t(subject.shortTitle, lang) : ""}
                  </span>
                </div>

                <h2 className="text-lg font-extrabold text-neutral-800">
                  {t(paper.title, lang)}
                </h2>

                <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold text-neutral-500">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {paper.durationMinutes} min
                  </span>
                  <span>• {paper.questions.length} Qs</span>
                  <span>• {t(paper.difficulty, lang)}</span>
                </div>
              </div>

              <div className="mt-5 border-t pt-3">
                <Button
                  size="sm"
                  variant="secondary"
                  className="w-full gap-2"
                  onClick={() => setActivePaper(paper)}
                >
                  <Play className="h-4 w-4" />
                  {lang === "ms" ? "Mula Kertas Ini" : "Start Paper Drill"}
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
