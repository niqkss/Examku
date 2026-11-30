"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

import { MAX_HEARTS } from "@/constants";
import type {
  ChapterAttemptRecord,
  DrillAttemptRecord,
} from "@/lib/analysis";
import type { Language } from "@/lib/i18n";
import type { ParsedSchoolQuestion } from "@/lib/security";

export type CustomSchoolPaper = {
  id: string;
  title: string;
  schoolName: string;
  subjectId: string;
  form: 4 | 5;
  createdAt: string;
  imagePreview?: string;
  questions: ParsedSchoolQuestion[];
};

type ExamkuState = {
  lang: Language;
  theme: "light" | "dark";
  isGuest: boolean;
  activeSubjectId: string;
  activeFormFilter: "all" | 4 | 5;
  hearts: number;
  points: number;
  completedLessonIds: string[];
  chapterAttempts: Record<string, ChapterAttemptRecord>;
  drillAttempts: Record<string, DrillAttemptRecord>;
  customPapers: CustomSchoolPaper[];

  setLang: (lang: Language) => void;
  setTheme: (theme: "light" | "dark") => void;
  enterGuestMode: () => void;
  exitGuestMode: () => void;
  setActiveSubject: (subjectId: string) => void;
  setActiveFormFilter: (form: "all" | 4 | 5) => void;
  recordQuestionResult: (params: {
    subjectId: string;
    chapterId: string;
    form: 4 | 5;
    isCorrect: boolean;
  }) => void;
  completeLesson: (lessonId: string, earnedPoints: number) => void;
  recordDrillResult: (params: {
    drillId: string;
    subjectId: string;
    kind: "prediction" | "mrsm" | "sbp" | "school";
    correct: number;
    total: number;
  }) => void;
  refillGuestHearts: () => boolean;
  addCustomPaper: (paper: CustomSchoolPaper) => void;
  removeCustomPaper: (id: string) => void;
  resetLocalProgress: () => void;
};

function setCookieSafe(name: string, value: string) {
  if (typeof document !== "undefined") {
    document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=31536000; SameSite=Lax`;
  }
}

export const useExamkuStore = create<ExamkuState>()(
  persist(
    (set, get) => ({
      lang: "en",
      theme: "light",
      isGuest: false,
      activeSubjectId: "sejarah",
      activeFormFilter: "all",
      hearts: MAX_HEARTS,
      points: 0,
      completedLessonIds: [],
      chapterAttempts: {},
      drillAttempts: {},
      customPapers: [],

      setLang: (lang) => {
        setCookieSafe("examku_lang", lang);
        set({ lang });
      },

      setTheme: (theme) => {
        set({ theme });
      },

      enterGuestMode: () => {
        setCookieSafe("examku_guest", "1");
        set({
          isGuest: true,
          hearts: MAX_HEARTS,
          points: 0,
          completedLessonIds: [],
          chapterAttempts: {},
          drillAttempts: {},
          customPapers: [],
        });
      },

      exitGuestMode: () => {
        if (typeof document !== "undefined") {
          document.cookie = "examku_guest=; path=/; max-age=0; SameSite=Lax";
        }
        set({ isGuest: false });
      },

      setActiveSubject: (subjectId) => set({ activeSubjectId: subjectId }),

      setActiveFormFilter: (activeFormFilter) => set({ activeFormFilter }),

      recordQuestionResult: ({ subjectId, chapterId, form, isCorrect }) =>
        set((state) => {
          const prev = state.chapterAttempts[chapterId] ?? {
            subjectId,
            chapterId,
            form,
            correct: 0,
            total: 0,
            lastAttemptedAt: new Date().toISOString(),
          };
          return {
            points: isCorrect ? state.points + 10 : state.points,
            hearts: isCorrect ? state.hearts : Math.max(0, state.hearts - 1),
            chapterAttempts: {
              ...state.chapterAttempts,
              [chapterId]: {
                ...prev,
                correct: prev.correct + (isCorrect ? 1 : 0),
                total: prev.total + 1,
                lastAttemptedAt: new Date().toISOString(),
              },
            },
          };
        }),

      completeLesson: (lessonId, earnedPoints) =>
        set((state) => ({
          points: state.points + earnedPoints,
          completedLessonIds: state.completedLessonIds.includes(lessonId)
            ? state.completedLessonIds
            : [...state.completedLessonIds, lessonId],
        })),

      recordDrillResult: ({ drillId, subjectId, kind, correct, total }) =>
        set((state) => ({
          points: state.points + correct * 15,
          drillAttempts: {
            ...state.drillAttempts,
            [drillId]: {
              drillId,
              subjectId,
              kind,
              correct,
              total,
              attemptedAt: new Date().toISOString(),
            },
          },
        })),

      refillGuestHearts: () => {
        const state = get();
        if (state.hearts >= MAX_HEARTS || state.points < 50) return false;
        set({ hearts: MAX_HEARTS, points: state.points - 50 });
        return true;
      },

      addCustomPaper: (paper) =>
        set((state) => ({
          customPapers: [paper, ...state.customPapers].slice(0, 20),
        })),

      removeCustomPaper: (id) =>
        set((state) => ({
          customPapers: state.customPapers.filter((p) => p.id !== id),
        })),

      resetLocalProgress: () =>
        set({
          hearts: MAX_HEARTS,
          points: 0,
          completedLessonIds: [],
          chapterAttempts: {},
          drillAttempts: {},
        }),
    }),
    {
      name: "examku-spm-storage",
      partialize: (state) =>
        state.isGuest
          ? {
              lang: state.lang,
              theme: state.theme,
              isGuest: state.isGuest,
              activeSubjectId: state.activeSubjectId,
              activeFormFilter: state.activeFormFilter,
            }
          : {
              lang: state.lang,
              theme: state.theme,
              isGuest: false,
              activeSubjectId: state.activeSubjectId,
              activeFormFilter: state.activeFormFilter,
              hearts: state.hearts,
              points: state.points,
              completedLessonIds: state.completedLessonIds,
              chapterAttempts: state.chapterAttempts,
              drillAttempts: state.drillAttempts,
              customPapers: state.customPapers,
            },
    }
  )
);
