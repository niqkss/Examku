import { getSpmGrade, type StudentAnalysisReport } from "./analysis";
import type { LocalizedText } from "./i18n";

export type MlQuizPrediction = {
  actualScorePct: number;
  actualGrade: string;
  predictedActualSpmPct: number;
  predictedActualSpmGrade: string;
  confidencePct: number;
  marginPct: number;
  feedback: LocalizedText;
};

export type MlStudentProjection = {
  hasModelData: boolean;
  predictedSpmScorePct: number;
  predictedSpmGrade: string;
  confidencePct: number;
  marginPct: number;
  gradeBandLabel: LocalizedText;
  featureWeights: {
    accuracyWeight: number;
    coverageWeight: number;
    kbatWeight: number;
    consistencyWeight: number;
  };
  projectedGainIfWeakestFixed: number;
  recommendedFocus: LocalizedText;
};

function clamp(val: number, min: number, max: number) {
  return Math.max(min, Math.min(max, val));
}

/**
 * Predicts real SPM exam outcome immediately after a past-year paper, prediction drill, or chapter quiz.
 * Combines direct quiz accuracy with historical learner proficiency and mistake retry penalty.
 */
export function predictQuizSpmOutcome(params: {
  accuracyScore: number;
  questionCount: number;
  wrongAttemptsCount: number;
  historicalReport?: StudentAnalysisReport;
}): MlQuizPrediction {
  const { accuracyScore, questionCount, wrongAttemptsCount, historicalReport } = params;
  const actualGrade = getSpmGrade(accuracyScore, true);

  const xAccuracy = clamp(accuracyScore, 0, 100);
  const retryPenalty =
    questionCount > 0
      ? Math.min(18, Math.round((wrongAttemptsCount / questionCount) * 20))
      : 0;
  const xFirstTry = clamp(xAccuracy - retryPenalty, 0, 100);

  const hasPrior = Boolean(historicalReport && historicalReport.totalAttempted > 0);
  const xPrior = hasPrior ? historicalReport!.overallReadinessPct : xAccuracy;
  const pressureBias = questionCount >= 10 ? 1.5 : -2.5;

  const rawPredicted =
    0.58 * xAccuracy + 0.22 * xFirstTry + 0.2 * xPrior + pressureBias;
  const predictedActualSpmPct = clamp(Math.round(rawPredicted), 0, 100);
  const predictedActualSpmGrade = getSpmGrade(predictedActualSpmPct, true);

  const priorSamples = historicalReport?.totalAttempted ?? 0;
  const confidencePct = clamp(
    Math.round(54 + questionCount * 1.6 + Math.min(20, priorSamples * 0.5)),
    55,
    96
  );
  const marginPct = clamp(Math.round((100 - confidencePct) / 3), 2, 14);

  let feedback: LocalizedText;
  if (predictedActualSpmPct >= 80) {
    feedback = {
      en: "Strong A/A+ trajectory! Maintain timed Paper 2 full-mark keywords.",
      ms: "Trajektori A/A+ yang sangat kukuh! Kekalkan kata kunci penuh Kertas 2.",
    };
  } else if (predictedActualSpmPct >= 65) {
    feedback = {
      en: "Solid Credit-to-Distinction range. Drilling missed KBAT items can lift you to A-.",
      ms: "Tahap Kepujian ke Cemerlang. Ulang kaji soalan KBAT yang tersilap untuk lonjak ke A-.",
    };
  } else if (predictedActualSpmPct >= 45) {
    feedback = {
      en: "Pass to Lower Credit zone. Strengthen Form 4 foundations and repeat missed circles.",
      ms: "Zon Lulus ke Kepujian Bawah. Kukuhkan bab asas Tingkatan 4 dan ulang pusingan silap.",
    };
  } else {
    feedback = {
      en: "High exam risk detected. Practice Chapter 1 guided drills before full past-year papers.",
      ms: "Risiko peperiksaan tinggi dikesan. Latih Bab 1 dahulu sebelum kertas penuh SPM.",
    };
  }

  return {
    actualScorePct: Math.round(xAccuracy),
    actualGrade,
    predictedActualSpmPct,
    predictedActualSpmGrade,
    confidencePct,
    marginPct,
    feedback,
  };
}

/**
 * Computes holistic SPM ML prediction from cumulative student telemetry in /analysis.
 */
export function computeMlStudentProjection(
  report: StudentAnalysisReport
): MlStudentProjection {
  const hasModelData = report.totalAttempted > 0;

  if (!hasModelData) {
    return {
      hasModelData: false,
      predictedSpmScorePct: 0,
      predictedSpmGrade: "—",
      confidencePct: 0,
      marginPct: 0,
      gradeBandLabel: {
        en: "Awaiting training samples — complete at least 1 SPM paper or chapter circle.",
        ms: "Menunggu data latihan — lengkapkan sekurang-kurangnya 1 kertas SPM atau bulatan bab.",
      },
      featureWeights: {
        accuracyWeight: 52,
        coverageWeight: 18,
        kbatWeight: 18,
        consistencyWeight: 12,
      },
      projectedGainIfWeakestFixed: 0,
      recommendedFocus: {
        en: "Complete any SPM 2024 paper or Form 4 Chapter 1 quiz to initialise your ML Grade Predictor.",
        ms: "Selesaikan mana-mana kertas SPM 2024 atau kuiz Bab 1 untuk mengaktifkan Peramal Gred ML.",
      },
    };
  }

  const activeSubjects = report.subjectAnalyses.filter(
    (s) => s.totalQuestionsAttempted > 0
  );
  const scores = activeSubjects.map((s) => s.accuracyPct);
  const mean = scores.reduce((a, b) => a + b, 0) / Math.max(1, scores.length);
  const variance =
    scores.reduce((acc, s) => acc + Math.pow(s - mean, 2), 0) /
    Math.max(1, scores.length);
  const stdDev = Math.sqrt(variance);

  const consistencyScore = clamp(100 - stdDev * 1.4, 25, 100);
  const coverageBonus = clamp(report.overallCoveragePct, 10, 100);
  const kbatProxy = clamp(report.overallDrillPct || report.overallAccuracyPct - 3, 0, 100);

  const predictedSpmScorePct = clamp(
    Math.round(
      0.52 * report.overallAccuracyPct +
        0.18 * coverageBonus +
        0.18 * kbatProxy +
        0.12 * consistencyScore
    ),
    0,
    100
  );
  const predictedSpmGrade = getSpmGrade(predictedSpmScorePct, true);

  const confidencePct = clamp(
    Math.round(
      50 + Math.min(35, report.totalAttempted * 1.5) + Math.min(12, activeSubjects.length * 2)
    ),
    52,
    97
  );
  const marginPct = clamp(Math.round((100 - confidencePct) / 3), 2, 15);

  const weakestChapter = report.weakChapters[0];
  const projectedGainIfWeakestFixed = weakestChapter
    ? clamp(Math.round((85 - weakestChapter.accuracyPct) * 0.22), 2, 14)
    : 3;

  const gradeBandLabel: LocalizedText =
    predictedSpmScorePct >= 80
      ? {
          en: "Cemerlang Tertinggi / Tinggi (A- to A+)",
          ms: "Cemerlang Tertinggi / Tinggi (A- hingga A+)",
        }
      : predictedSpmScorePct >= 60
        ? {
            en: "Kepujian Tinggi / Kepujian (B to B+)",
            ms: "Kepujian Tinggi / Kepujian (B hingga B+)",
          }
        : predictedSpmScorePct >= 40
          ? {
              en: "Lulus Atas / Lulus (E to C+)",
              ms: "Lulus Atas / Lulus (E hingga C+)",
            }
          : {
              en: "Perlu Pemulihan Segera (G)",
              ms: "Perlu Pemulihan Segera (G)",
            };

  const recommendedFocus: LocalizedText = weakestChapter
    ? {
        en: `Highest ML Leverage (+${projectedGainIfWeakestFixed}% boost): Drill "${weakestChapter.chapter.title.en}" (${weakestChapter.accuracyPct}%) to lift your SPM projection.`,
        ms: `Impak ML Tertinggi (+${projectedGainIfWeakestFixed}% lonjakan): Ulang kaji "${weakestChapter.chapter.title.ms}" (${weakestChapter.accuracyPct}%) untuk tingkatkan ramalan SPM.`,
      }
    : {
        en: `Consistency score ${Math.round(consistencyScore)}%. Attempt full 40-question Past-Year K1 papers to lift model confidence above 90%.`,
        ms: `Skor konsistensi ${Math.round(consistencyScore)}%. Jawab Kertas 1 penuh (40 soalan) untuk naikkan keyakinan model melebihi 90%.`,
      };

  return {
    hasModelData: true,
    predictedSpmScorePct,
    predictedSpmGrade,
    confidencePct,
    marginPct,
    gradeBandLabel,
    featureWeights: {
      accuracyWeight: 52,
      coverageWeight: 18,
      kbatWeight: 18,
      consistencyWeight: 12,
    },
    projectedGainIfWeakestFixed,
    recommendedFocus,
  };
}
