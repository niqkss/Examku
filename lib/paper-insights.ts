import type { DrillAttemptRecord } from "@/lib/analysis";
import type { CustomSchoolPaper } from "@/store/use-examku-store";

export type PaperTopicCluster = {
  topic: string;
  count: number;
  pct: number;
  questionNumbers: number[];
};

export type MultiPaperTopicRow = {
  topic: string;
  totalCount: number;
  questionPct: number;
  papersAppearedIds: string[];
  paperAppearancePct: number;
  cycleStatus: "core" | "overdue" | "recent";
};

export type SimilarQuestionPair = {
  paperATitle: string;
  questionAIndex: number;
  questionAText: string;
  paperBTitle: string;
  questionBIndex: number;
  questionBText: string;
  similarityPct: number;
};

const STOPWORDS = new Set([
  "the", "and", "for", "that", "this", "with", "from", "what", "which", "when",
  "where", "how", "why", "who", "are", "was", "were", "will", "would", "can",
  "could", "following", "shows", "diagram", "figure", "table", "graph", "below",
  "above", "between", "during", "after", "before", "into", "about", "statement",
  "correct", "true", "false", "except", "not", "best", "most", "type", "types",
  "yang", "dan", "untuk", "dengan", "dari", "daripada", "pada", "dalam", "atau",
  "antara", "berikut", "manakah", "apakah", "mengapakah", "bagaimanakah", "rajah",
  "jadual", "graf", "menunjukkan", "bawah", "atas", "betul", "salah", "kecuali",
  "adalah", "ialah", "satu", "dua", "tiga", "empat", "sebuah", "seorang", "jenis",
  "kesan", "faktor", "proses", "ciri", "fungsi", "struktur", "contoh", "nilai",
  "kira", "calculate", "determine", "find", "explain", "state", "name", "list",
]);

const KNOWN_TOPIC_RULES: { topic: string; regex: RegExp }[] = [
  { topic: "Wheatstone Bridge & Thevenin", regex: /\b(wheatstone|thevenin|vth|rth|galvanometer|bridge|unbalance)\b/i },
  { topic: "Meters, Sensitivity & Deflection", regex: /\b(voltmeter|ammeter|moving-coil|full-scale|deflection|sensitivity|internal resistance)\b/i },
  { topic: "Piezoelectric & Transducers", regex: /\b(piezoelectric|barium titanate|quartz|transducer|pickup|permittivity|modulus of elasticity|strain|capacitance)\b/i },
  { topic: "Thermal Noise & RTD Sensors", regex: /\b(thermal noise|boltzmann|rtd|bandwidth|rms|noise voltage|temperature detector)\b/i },
  { topic: "Cell Structure & Organelles", regex: /\b(sel|cell|mitokondria|ribosom|lisosom|sentriol|nukleus|nucleus|membran|organel)\b/i },
  { topic: "Plant Physiology & Transport", regex: /\b(tumbuhan|plant|akar|root|eudikot|xilem|floem|stoma|fotosintesis|embrio|transpirasi|dew|embun)\b/i },
  { topic: "Respiration, Enzymes & Metabolism", regex: /\b(enzim|enzyme|respirasi|respiration|atp|glukosa|glucose|metabolisme)\b/i },
  { topic: "Ecology & Nitrogen Cycle", regex: /\b(bakteria|bacteria|rhizobium|nitrat|nitrate|ammonium|sungai|river|ekosistem|oksigen terlarut)\b/i },
  { topic: "Genetics, Division & Tissue", regex: /\b(tisu|tissue|mitosis|meiosis|dna|mutasi|mutation|gen|kromosom)\b/i },
  { topic: "Chemical Bonds, Acids & Reactions", regex: /\b(mol|atom|ion|asid|alkali|elektrolisis|polimer|ester|hidrokarbon|tindak balas|reaction)\b/i },
  { topic: "Forces, Motion, Waves & Circuits", regex: /\b(halaju|velocity|pecutan|newton|daya|gelombang|wave|litar|circuit|voltan|rintangan)\b/i },
  { topic: "Algebra, Functions, Graphs & Calculus", regex: /\b(matriks|matrix|fungsi|function|graf|graph|kebarangkalian|probability|kamiran|integral|dy\/dx|vektor)\b/i },
  { topic: "Malaysian History & Governance", regex: /\b(melaka|merdeka|malayan union|perlembagaan|kesultanan|nasionalisme|komunis|british)\b/i },
];

function extractTokens(text: string): string[] {
  return (text.toLowerCase().match(/[a-z]{4,}/g) ?? []).filter(
    (w) => !STOPWORDS.has(w)
  );
}

function capitalizeWord(w: string): string {
  return w.charAt(0).toUpperCase() + w.slice(1);
}

function classifyQuestionStructure(qText: string, hasDiagramImg: boolean) {
  if (hasDiagramImg || /\b(rajah|diagram|graf|graph|jadual|table|figure|chart)\b/i.test(qText)) {
    return "diagram" as const;
  }
  if (/\d+\s*[+\-*/=^%]\s*\d+|\b(calculate|kira|hitung|find the value|cari nilai|solve|selesaikan)\b/i.test(qText)) {
    return "calculation" as const;
  }
  if (/\b(situation|situasi|experiment|eksperimen|case|kes|scenario|what happens|apakah yang berlaku|effect|kesan|why|mengapa)\b/i.test(qText)) {
    return "application" as const;
  }
  return "concept" as const;
}

function toSpmGrade(pct: number): string {
  if (pct >= 90) return "A+";
  if (pct >= 80) return "A";
  if (pct >= 75) return "A-";
  if (pct >= 70) return "B+";
  if (pct >= 65) return "B";
  if (pct >= 55) return "C+";
  if (pct >= 50) return "C";
  if (pct >= 40) return "D";
  return "E";
}

function extractPaperYear(title: string, createdAt: string): number {
  const m = title.match(/\b(20[12]\d)\b/);
  if (m) return Number(m[1]);
  return new Date(createdAt).getTime();
}

export function analyzeMultiplePapers(
  rawPapers: CustomSchoolPaper[],
  drillAttempts: Record<string, DrillAttemptRecord> = {}
) {
  // Sort chronologically (oldest -> newest) so cycle gap / overdue detection is accurate
  const papers = [...rawPapers].sort(
    (a, b) =>
      extractPaperYear(a.title, a.createdAt) -
      extractPaperYear(b.title, b.createdAt)
  );
  let totalQuestions = 0;
  let diagramQuestions = 0;
  let calculationQuestions = 0;
  let applicationQuestions = 0;
  let conceptQuestions = 0;

  let attemptedCorrect = 0;
  let attemptedTotal = 0;
  let attemptedPapersCount = 0;

  const topicMap = new Map<
    string,
    { totalCount: number; paperIds: Set<string> }
  >();
  const dynamicWordMap = new Map<
    string,
    { totalCount: number; paperIds: Set<string> }
  >();

  const questionEntries: {
    paperId: string;
    paperTitle: string;
    index: number;
    text: string;
    tokens: Set<string>;
  }[] = [];

  for (const paper of papers) {
    const attempt = drillAttempts[paper.id];
    if (attempt && attempt.total > 0) {
      attemptedPapersCount += 1;
      attemptedCorrect += attempt.correct;
      attemptedTotal += attempt.total;
    }

    paper.questions.forEach((q, idx) => {
      totalQuestions += 1;
      const structure = classifyQuestionStructure(
        q.question,
        Boolean(q.diagramImage)
      );
      if (structure === "diagram") diagramQuestions += 1;
      else if (structure === "calculation") calculationQuestions += 1;
      else if (structure === "application") applicationQuestions += 1;
      else conceptQuestions += 1;

      const haystack = `${q.question} ${q.options.map((o) => o.text).join(" ")}`;
      const tokens = extractTokens(haystack);
      questionEntries.push({
        paperId: paper.id,
        paperTitle: paper.title,
        index: idx + 1,
        text: q.question,
        tokens: new Set(extractTokens(q.question)),
      });

      let matchedKnown = false;
      for (const rule of KNOWN_TOPIC_RULES) {
        if (rule.regex.test(haystack)) {
          const prev = topicMap.get(rule.topic) ?? {
            totalCount: 0,
            paperIds: new Set<string>(),
          };
          prev.totalCount += 1;
          prev.paperIds.add(paper.id);
          topicMap.set(rule.topic, prev);
          matchedKnown = true;
        }
      }

      // Universal concept extraction (works for university / any subject!)
      if (!matchedKnown) {
        const uniqueWords = Array.from(new Set(tokens)).slice(0, 6);
        for (const w of uniqueWords) {
          const prev = dynamicWordMap.get(w) ?? {
            totalCount: 0,
            paperIds: new Set<string>(),
          };
          prev.totalCount += 1;
          prev.paperIds.add(paper.id);
          dynamicWordMap.set(w, prev);
        }
      }
    });
  }

  // Merge top dynamic concepts (for university or non-SPM papers) if known SPM rules matched fewer than 3 topics
  if (topicMap.size < 3) {
    const topDynamic = Array.from(dynamicWordMap.entries())
      .filter(([, info]) => info.totalCount >= 2)
      .sort(
        (a, b) =>
          b[1].paperIds.size - a[1].paperIds.size ||
          b[1].totalCount - a[1].totalCount
      )
      .slice(0, 8);

    for (const [word, info] of topDynamic) {
      topicMap.set(`Concept: ${capitalizeWord(word)}`, info);
    }
  }

  // Find similar / repeated questions across DIFFERENT papers
  const similarPairs: SimilarQuestionPair[] = [];
  for (let i = 0; i < questionEntries.length; i++) {
    for (let j = i + 1; j < questionEntries.length; j++) {
      const a = questionEntries[i];
      const b = questionEntries[j];
      if (a.paperId === b.paperId) continue;
      if (a.tokens.size < 3 || b.tokens.size < 3) continue;

      let overlap = 0;
      for (const tok of a.tokens) {
        if (b.tokens.has(tok)) overlap += 1;
      }
      const union = a.tokens.size + b.tokens.size - overlap;
      const sim = union > 0 ? overlap / union : 0;
      if (sim >= 0.42) {
        similarPairs.push({
          paperATitle: a.paperTitle,
          questionAIndex: a.index,
          questionAText: a.text,
          paperBTitle: b.paperTitle,
          questionBIndex: b.index,
          questionBText: b.text,
          similarityPct: Math.round(sim * 100),
        });
      }
    }
  }
  similarPairs.sort((a, b) => b.similarityPct - a.similarityPct);

  const diagramPct =
    totalQuestions > 0 ? Math.round((diagramQuestions / totalQuestions) * 100) : 0;
  const calculationPct =
    totalQuestions > 0 ? Math.round((calculationQuestions / totalQuestions) * 100) : 0;
  const applicationPct =
    totalQuestions > 0 ? Math.round((applicationQuestions / totalQuestions) * 100) : 0;
  const conceptPct =
    totalQuestions > 0 ? Math.round((conceptQuestions / totalQuestions) * 100) : 0;

  const combinedAccuracyPct =
    attemptedTotal > 0
      ? Math.round((attemptedCorrect / attemptedTotal) * 100)
      : null;

  const topicRows: MultiPaperTopicRow[] = Array.from(topicMap.entries())
    .map(([topic, info]) => {
      const appearancePct =
        papers.length > 0
          ? Math.round((info.paperIds.size / papers.length) * 100)
          : 0;

      // Determine cycle status across chronologically sorted papers
      const latestPaperId = papers[papers.length - 1]?.id;
      const prevPaperId = papers[papers.length - 2]?.id;
      const inLatest = latestPaperId ? info.paperIds.has(latestPaperId) : false;
      const inPrev = prevPaperId ? info.paperIds.has(prevPaperId) : false;

      let cycleStatus: MultiPaperTopicRow["cycleStatus"] = "recent";
      if (appearancePct >= 75) {
        cycleStatus = "core";
      } else if (papers.length >= 3 && !inLatest && !inPrev) {
        cycleStatus = "overdue";
      } else if (papers.length >= 2 && !inLatest) {
        cycleStatus = "overdue";
      }

      return {
        topic,
        totalCount: info.totalCount,
        questionPct:
          totalQuestions > 0
            ? Math.round((info.totalCount / totalQuestions) * 100)
            : 0,
        papersAppearedIds: Array.from(info.paperIds),
        paperAppearancePct: appearancePct,
        cycleStatus,
      };
    })
    .sort(
      (a, b) =>
        b.paperAppearancePct - a.paperAppearancePct ||
        b.totalCount - a.totalCount
    );

  const topTopics = topicRows.slice(0, 3);
  const predictedGrade =
    combinedAccuracyPct !== null ? toSpmGrade(combinedAccuracyPct) : "—";

  return {
    paperCount: papers.length,
    totalQuestions,
    diagramQuestions,
    calculationQuestions,
    applicationQuestions,
    conceptQuestions,
    diagramPct,
    calculationPct,
    applicationPct,
    conceptPct,
    attemptedPapersCount,
    attemptedCorrect,
    attemptedTotal,
    combinedAccuracyPct,
    predictedGrade,
    topicRows,
    topTopics,
    similarPairs: similarPairs.slice(0, 5),
  };
}
