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

export const HEART_REGEN_MS = 10 * 60 * 1000;

export type CustomPaperStatus = "queued" | "processing" | "ready" | "error";

export type CustomSchoolPaper = {
  id: string;
  title: string;
  schoolName: string;
  subjectId: string;
  form: 0 | 4 | 5;
  createdAt: string;
  status?: CustomPaperStatus;
  mode?: "auto" | "manual";
  sourceFileName?: string;
  processingNote?: string;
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
  maxHearts: number;
  lastHeartLostAt: number | null;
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
  recordAnswerOutcome: (isCorrect: boolean) => void;
  completeLesson: (lessonId: string, earnedPoints: number) => void;
  recordDrillResult: (params: {
    drillId: string;
    subjectId: string;
    kind: "prediction" | "mrsm" | "sbp" | "school";
    correct: number;
    total: number;
  }) => void;
  refillGuestHearts: () => boolean;
  earnHeartFromPractice: () => void;
  syncHeartRegen: () => void;
  setCustomPapers: (papers: CustomSchoolPaper[]) => void;
  mergeCustomPapers: (serverPapers: CustomSchoolPaper[]) => void;
  addCustomPaper: (paper: CustomSchoolPaper) => void;
  updateCustomPaper: (id: string, patch: Partial<CustomSchoolPaper>) => void;
  removeCustomPaper: (id: string) => void;
  hydrateProgressFromServer: () => Promise<void>;
  resetLocalProgress: () => void;
};

let syncTimer: ReturnType<typeof setTimeout> | null = null;
function scheduleProgressSync(getState: () => ExamkuState) {
  if (typeof window === "undefined") return;
  if (syncTimer) clearTimeout(syncTimer);
  syncTimer = setTimeout(() => {
    const s = getState();
    if (s.isGuest) return;
    fetch("/api/user-progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        hearts: s.hearts,
        points: s.points,
        completedLessonIds: s.completedLessonIds,
        chapterAttempts: s.chapterAttempts,
        drillAttempts: s.drillAttempts,
      }),
    }).catch(() => {});
  }, 300);
}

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
      maxHearts: MAX_HEARTS,
      lastHeartLostAt: null,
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

      recordQuestionResult: ({ subjectId, chapterId, form, isCorrect }) => {
        set((state) => {
          const prev = state.chapterAttempts[chapterId] ?? {
            subjectId,
            chapterId,
            form,
            correct: 0,
            total: 0,
            lastAttemptedAt: new Date().toISOString(),
          };
          const nextHearts = isCorrect
            ? state.hearts
            : Math.max(0, state.hearts - 1);
          return {
            points: isCorrect ? state.points + 10 : state.points,
            hearts: nextHearts,
            lastHeartLostAt:
              nextHearts < MAX_HEARTS
                ? (state.lastHeartLostAt ?? Date.now())
                : null,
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
        });
        scheduleProgressSync(get);
      },

      recordAnswerOutcome: (isCorrect) => {
        set((state) => {
          const nextHearts = isCorrect
            ? state.hearts
            : Math.max(0, state.hearts - 1);
          return {
            points: isCorrect ? state.points + 10 : state.points,
            hearts: nextHearts,
            lastHeartLostAt:
              nextHearts < MAX_HEARTS
                ? (state.lastHeartLostAt ?? Date.now())
                : null,
          };
        });
        scheduleProgressSync(get);
      },

      completeLesson: (lessonId, earnedPoints) => {
        set((state) => ({
          points: state.points + earnedPoints,
          completedLessonIds: state.completedLessonIds.includes(lessonId)
            ? state.completedLessonIds
            : [...state.completedLessonIds, lessonId],
        }));
        scheduleProgressSync(get);
      },

      recordDrillResult: ({ drillId, subjectId, kind, correct, total }) => {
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
        }));
        scheduleProgressSync(get);
      },

      refillGuestHearts: () => {
        const state = get();
        const cap = state.maxHearts || MAX_HEARTS;
        if (state.hearts >= cap || state.points < 50) return false;
        set({ hearts: cap, lastHeartLostAt: null, points: state.points - 50 });
        scheduleProgressSync(get);
        return true;
      },

      earnHeartFromPractice: () => {
        const state = get();
        const cap = state.maxHearts || MAX_HEARTS;
        const nextHearts = Math.min(cap, state.hearts + 1);
        set({
          hearts: nextHearts,
          lastHeartLostAt:
            nextHearts >= cap ? null : (state.lastHeartLostAt ?? Date.now()),
        });
        scheduleProgressSync(get);
      },

      syncHeartRegen: () => {
        const state = get();
        const cap = state.maxHearts || MAX_HEARTS;
        if (state.hearts >= cap || !state.lastHeartLostAt) return;
        const elapsed = Date.now() - state.lastHeartLostAt;
        const gained = Math.floor(elapsed / HEART_REGEN_MS);
        if (gained <= 0) return;
        const nextHearts = Math.min(cap, state.hearts + gained);
        set({
          hearts: nextHearts,
          lastHeartLostAt:
            nextHearts >= cap
              ? null
              : state.lastHeartLostAt + gained * HEART_REGEN_MS,
        });
        scheduleProgressSync(get);
      },

      setCustomPapers: (papers) =>
        set({ customPapers: papers.slice(0, 20) }),

      mergeCustomPapers: (serverPapers) =>
        set((state) => {
          const map = new Map<string, CustomSchoolPaper>();
          // Keep in-flight local items or newly created local items first
          for (const local of state.customPapers) {
            map.set(local.id, local);
          }
          // Upsert authoritative server papers (preserving in-memory diagrams if already loaded)
          for (const srv of serverPapers) {
            const existing = map.get(srv.id);
            map.set(srv.id, {
              ...srv,
              questions: srv.questions.map((q, idx) => ({
                ...q,
                diagramImage:
                  q.diagramImage ?? existing?.questions?.[idx]?.diagramImage,
              })),
            });
          }
          const merged = Array.from(map.values()).sort(
            (a, b) =>
              new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
          return { customPapers: merged.slice(0, 20) };
        }),

      addCustomPaper: (paper) =>
        set((state) => ({
          customPapers: [paper, ...state.customPapers].slice(0, 20),
        })),

      updateCustomPaper: (id, patch) =>
        set((state) => ({
          customPapers: state.customPapers.map((p) =>
            p.id === id ? { ...p, ...patch } : p
          ),
        })),

      removeCustomPaper: (id) =>
        set((state) => ({
          customPapers: state.customPapers.filter((p) => p.id !== id),
        })),

      hydrateProgressFromServer: async () => {
        try {
          const res = await fetch("/api/user-progress");
          if (!res.ok) return;
          const data = (await res.json()) as {
            signedIn?: boolean;
            hearts?: number;
            maxHearts?: number;
            points?: number;
            completedLessonIds?: string[];
            chapterAttempts?: Record<string, ChapterAttemptRecord>;
            drillAttempts?: Record<string, DrillAttemptRecord>;
          };
          if (!data.signedIn) return;
          set((state) => ({
            hearts: typeof data.hearts === "number" ? data.hearts : state.hearts,
            maxHearts:
              typeof data.maxHearts === "number"
                ? data.maxHearts
                : state.maxHearts,
            points: Math.max(state.points, data.points ?? 0),
            completedLessonIds: Array.from(
              new Set([
                ...state.completedLessonIds,
                ...(data.completedLessonIds ?? []),
              ])
            ),
            chapterAttempts: {
              ...state.chapterAttempts,
              ...(data.chapterAttempts ?? {}),
            },
            drillAttempts: {
              ...state.drillAttempts,
              ...(data.drillAttempts ?? {}),
            },
          }));
        } catch {
          // ignore offline error
        }
      },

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
              lastHeartLostAt: state.lastHeartLostAt,
              points: state.points,
              completedLessonIds: state.completedLessonIds,
              chapterAttempts: state.chapterAttempts,
              drillAttempts: state.drillAttempts,
              customPapers: state.customPapers.slice(0, 20).map((p) => ({
                ...p,
                imagePreview: undefined,
                questions: p.questions.map((q) => ({
                  ...q,
                  diagramImage: undefined,
                })),
              })),
            },
    }
  )
);
