"use client";

import { useState } from "react";

import { Check, Filter, GraduationCap } from "lucide-react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { t, UI_TEXT } from "@/lib/i18n";
import { SPM_SUBJECTS, type SubjectCategory } from "@/lib/spm-data";
import { cn } from "@/lib/utils";
import { useExamkuStore } from "@/store/use-examku-store";

export default function CoursesPage() {
  const router = useRouter();
  const {
    lang,
    activeSubjectId,
    activeFormFilter,
    setActiveSubject,
    setActiveFormFilter,
  } = useExamkuStore();

  const [categoryFilter, setCategoryFilter] = useState<"all" | SubjectCategory>(
    "all"
  );

  const filteredSubjects = SPM_SUBJECTS.filter((s) =>
    categoryFilter === "all" ? true : s.category === categoryFilter
  );

  const handleSelectSubject = (subjectId: string) => {
    setActiveSubject(subjectId);
    router.push("/learn");
  };

  return (
    <div className="mx-auto max-w-[960px] px-4 pb-16">
      <div className="mb-6 flex flex-col gap-2">
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-green-300 bg-green-50 px-3 py-1 text-xs font-bold text-green-700">
          <GraduationCap className="h-4 w-4" />
          KSSM SPM Form 4 &amp; Form 5
        </div>
        <h1 className="text-2xl font-extrabold text-neutral-800">
          {t(UI_TEXT.subjectsPage.title, lang)}
        </h1>
        <p className="text-sm text-neutral-500">
          {t(UI_TEXT.subjectsPage.subtitle, lang)}
        </p>
      </div>

      {/* Category + Form Filters */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 bg-slate-50 p-3">
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            variant={categoryFilter === "all" ? "secondary" : "ghost"}
            onClick={() => setCategoryFilter("all")}
          >
            {t(UI_TEXT.subjectsPage.all, lang)}
          </Button>
          <Button
            size="sm"
            variant={categoryFilter === "main" ? "secondary" : "ghost"}
            onClick={() => setCategoryFilter("main")}
          >
            {t(UI_TEXT.subjectsPage.mainSubjects, lang)}
          </Button>
          <Button
            size="sm"
            variant={categoryFilter === "elective" ? "secondary" : "ghost"}
            onClick={() => setCategoryFilter("elective")}
          >
            {t(UI_TEXT.subjectsPage.electiveSubjects, lang)}
          </Button>
        </div>

        <div className="flex items-center gap-1.5">
          <Filter className="h-4 w-4 text-neutral-400" />
          {(["all", 4, 5] as const).map((f) => (
            <Button
              key={String(f)}
              size="sm"
              variant={activeFormFilter === f ? "primary" : "primaryOutline"}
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

      {/* Subjects Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredSubjects.map((subject) => {
          const isActive = subject.id === activeSubjectId;
          const visibleChapters =
            activeFormFilter === "all"
              ? subject.chapters
              : subject.chapters.filter((c) => c.form === activeFormFilter);

          return (
            <div
              key={subject.id}
              onClick={() => handleSelectSubject(subject.id)}
              className={cn(
                "flex cursor-pointer flex-col justify-between rounded-2xl border-2 border-b-4 bg-white p-5 transition hover:bg-slate-50 active:border-b-2",
                isActive && "border-green-500 bg-green-50/30"
              )}
            >
              <div>
                <div className="mb-3 flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl border bg-slate-50 text-2xl shadow-sm">
                      {subject.emoji}
                    </span>
                    <div>
                      <span
                        className={cn(
                          "inline-block rounded-md border px-2 py-0.5 text-[10px] font-extrabold uppercase",
                          subject.badgeBg
                        )}
                      >
                        {subject.category === "main"
                          ? lang === "ms"
                            ? "Teras"
                            : "Main"
                          : "STEM"}{" "}
                        • {subject.code}
                      </span>
                      <h2 className="mt-1 text-lg font-extrabold text-neutral-800">
                        {t(subject.title, lang)}
                      </h2>
                    </div>
                  </div>

                  {isActive && (
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-green-500 text-white">
                      <Check className="h-4 w-4 stroke-[3]" />
                    </div>
                  )}
                </div>

                <p className="mb-4 text-xs leading-relaxed text-neutral-500">
                  {t(subject.description, lang)}
                </p>
              </div>

              <div className="flex items-center justify-between border-t pt-3">
                <span className="text-xs font-bold text-neutral-600">
                  {visibleChapters.length}{" "}
                  {t(UI_TEXT.subjectsPage.chaptersCount, lang)}
                </span>
                <span className="text-xs font-extrabold text-green-600">
                  {t(UI_TEXT.subjectsPage.startSubject, lang)} →
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
