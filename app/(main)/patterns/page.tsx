"use client";

import { useState } from "react";

import { Check, Sparkles, TrendingUp } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { t } from "@/lib/i18n";
import { SPM_SUBJECTS } from "@/lib/spm-data";
import { SPM_PATTERNS_BY_SUBJECT, SPM_YEARS } from "@/lib/spm-patterns";
import { cn } from "@/lib/utils";
import { useExamkuStore } from "@/store/use-examku-store";

export default function PatternsPage() {
  const { lang, activeSubjectId, setActiveSubject } = useExamkuStore();
  const [selectedSubject, setSelectedSubject] = useState(activeSubjectId);

  const subject =
    SPM_SUBJECTS.find((s) => s.id === selectedSubject) ?? SPM_SUBJECTS[0];
  const patterns = SPM_PATTERNS_BY_SUBJECT[subject.id] ?? [];

  return (
    <div className="mx-auto max-w-[980px] space-y-6 px-4 pb-16">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-extrabold text-neutral-800">
            <TrendingUp className="h-7 w-7 text-indigo-600" />
            {lang === "ms"
              ? "Corak Kertas Peperiksaan SPM (2019–2025)"
              : "SPM Paper Patterns Across All Years (2019–2025)"}
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            {lang === "ms"
              ? "Lihat topik dan corak yang sama berulang setiap tahun dalam kertas SPM sebenar."
              : "Track identical recurring topics, sections, and exam patterns across past SPM years."}
          </p>
        </div>

        <Button variant="super" size="sm" asChild className="gap-1.5">
          <Link href="/predictions">
            <Sparkles className="h-4 w-4" />
            {lang === "ms" ? "Lihat Soalan Ramalan" : "Go to Predictions"}
          </Link>
        </Button>
      </div>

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
    </div>
  );
}
