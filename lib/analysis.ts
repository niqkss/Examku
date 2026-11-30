import { SPM_SUBJECTS, type SpmChapter, type SpmSubject } from "./spm-data";

export type ChapterAttemptRecord = {
  subjectId: string;
  chapterId: string;
  form: 4 | 5;
  correct: number;
  total: number;
  lastAttemptedAt: string;
};

export type DrillAttemptRecord = {
  drillId: string;
  subjectId: string;
  kind: "prediction" | "mrsm" | "sbp" | "school";
  correct: number;
  total: number;
  attemptedAt: string;
};

export function getSpmGrade(pct: number, hasAttempts = true): string {
  if (!hasAttempts) return "—";
  if (pct >= 90) return "A+";
  if (pct >= 80) return "A";
  if (pct >= 70) return "A-";
  if (pct >= 65) return "B+";
  if (pct >= 60) return "B";
  if (pct >= 55) return "C+";
  if (pct >= 50) return "C";
  if (pct >= 45) return "D";
  if (pct >= 40) return "E";
  return "G";
}

export type SubjectAnalysis = {
  subject: SpmSubject;
  totalQuestionsAttempted: number;
  totalCorrect: number;
  accuracyPct: number;
  completedChapters: number;
  totalChapters: number;
  coveragePct: number;
  readinessPct: number;
  grade: string;
};

export type ChapterAnalysis = {
  subject: SpmSubject;
  chapter: SpmChapter;
  accuracyPct: number;
  attempted: number;
  correct: number;
};

export type StudentAnalysisReport = {
  overallReadinessPct: number;
  overallAccuracyPct: number;
  overallCoveragePct: number;
  overallDrillPct: number;
  projectedGrade: string;
  totalAttempted: number;
  totalCorrect: number;
  completedChaptersCount: number;
  totalChaptersCount: number;
  subjectAnalyses: SubjectAnalysis[];
  weakChapters: ChapterAnalysis[];
  strongChapters: ChapterAnalysis[];
};

export function calculateStudentAnalysis(
  chapterAttempts: Record<string, ChapterAttemptRecord>,
  completedLessonIds: string[],
  drillAttempts: Record<string, DrillAttemptRecord>
): StudentAnalysisReport {
  const completedSet = new Set(completedLessonIds);

  let totalAttempted = 0;
  let totalCorrect = 0;
  let totalChaptersCount = 0;
  let completedChaptersCount = 0;

  const weakChapters: ChapterAnalysis[] = [];
  const strongChapters: ChapterAnalysis[] = [];

  const subjectAnalyses: SubjectAnalysis[] = SPM_SUBJECTS.map((subject) => {
    let subAttempted = 0;
    let subCorrect = 0;
    let subCompletedChapters = 0;

    for (const ch of subject.chapters) {
      totalChaptersCount += 1;
      const allLessonsDone =
        ch.lessons.length > 0 &&
        ch.lessons.every((l) => completedSet.has(l.id));
      if (allLessonsDone) {
        subCompletedChapters += 1;
        completedChaptersCount += 1;
      }

      const rec = chapterAttempts[ch.id];
      if (rec && rec.total > 0) {
        subAttempted += rec.total;
        subCorrect += rec.correct;
        const chAcc = Math.round((rec.correct / rec.total) * 100);
        const item: ChapterAnalysis = {
          subject,
          chapter: ch,
          accuracyPct: chAcc,
          attempted: rec.total,
          correct: rec.correct,
        };
        if (chAcc < 60) weakChapters.push(item);
        if (chAcc >= 80) strongChapters.push(item);
      }
    }

    // Add drill attempts for this subject
    const subjectDrills = Object.values(drillAttempts).filter(
      (d) => d.subjectId === subject.id
    );
    let drillCorrect = 0;
    let drillTotal = 0;
    for (const d of subjectDrills) {
      drillCorrect += d.correct;
      drillTotal += d.total;
    }

    totalAttempted += subAttempted + drillTotal;
    totalCorrect += subCorrect + drillCorrect;

    const combinedAttempted = subAttempted + drillTotal;
    const combinedCorrect = subCorrect + drillCorrect;

    const accuracyPct =
      combinedAttempted > 0
        ? Math.round((combinedCorrect / combinedAttempted) * 100)
        : 0;

    const coveragePct =
      subject.chapters.length > 0
        ? Math.round((subCompletedChapters / subject.chapters.length) * 100)
        : 0;

    const drillPct =
      drillTotal > 0 ? Math.round((drillCorrect / drillTotal) * 100) : accuracyPct;

    const readinessPct =
      combinedAttempted > 0 || subCompletedChapters > 0
        ? Math.round(accuracyPct * 0.5 + coveragePct * 0.3 + drillPct * 0.2)
        : 0;

    return {
      subject,
      totalQuestionsAttempted: combinedAttempted,
      totalCorrect: combinedCorrect,
      accuracyPct,
      completedChapters: subCompletedChapters,
      totalChapters: subject.chapters.length,
      coveragePct,
      readinessPct,
      grade: getSpmGrade(readinessPct, combinedAttempted > 0),
    };
  });

  const allDrills = Object.values(drillAttempts);
  const totalDrillCorrect = allDrills.reduce((sum, d) => sum + d.correct, 0);
  const totalDrillAttempts = allDrills.reduce((sum, d) => sum + d.total, 0);

  const overallAccuracyPct =
    totalAttempted > 0 ? Math.round((totalCorrect / totalAttempted) * 100) : 0;

  const overallCoveragePct =
    totalChaptersCount > 0
      ? Math.round((completedChaptersCount / totalChaptersCount) * 100)
      : 0;

  const overallDrillPct =
    totalDrillAttempts > 0
      ? Math.round((totalDrillCorrect / totalDrillAttempts) * 100)
      : overallAccuracyPct;

  const overallReadinessPct =
    totalAttempted > 0 || completedChaptersCount > 0
      ? Math.round(
          overallAccuracyPct * 0.5 +
            overallCoveragePct * 0.3 +
            overallDrillPct * 0.2
        )
      : 0;

  return {
    overallReadinessPct,
    overallAccuracyPct,
    overallCoveragePct,
    overallDrillPct,
    projectedGrade: getSpmGrade(overallReadinessPct, totalAttempted > 0),
    totalAttempted,
    totalCorrect,
    completedChaptersCount,
    totalChaptersCount,
    subjectAnalyses,
    weakChapters: weakChapters.sort((a, b) => a.accuracyPct - b.accuracyPct),
    strongChapters: strongChapters.sort((a, b) => b.accuracyPct - a.accuracyPct),
  };
}
