"use client";

import { useCallback, useEffect, useState } from "react";

import {
  CheckCircle2,
  Cpu,
  Heart,
  HelpCircle,
  Lightbulb,
  Loader2,
  X,
  XCircle,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Confetti from "react-confetti";
import { useAudio, useWindowSize } from "react-use";

import { DrawingPad, type DrawingData } from "@/components/drawing-pad";
import { LangToggle } from "@/components/lang-toggle";
import { QuestionVisual } from "@/components/question-visual";
import { SubjectAvatar, type AvatarExpression } from "@/components/subject-avatar";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { MAX_HEARTS } from "@/constants";
import { calculateStudentAnalysis } from "@/lib/analysis";
import {
  verifyDrawingLocally,
  type DrawingVerificationResult,
} from "@/lib/drawing-verifier";
import { t, UI_TEXT, type LocalizedText } from "@/lib/i18n";
import { predictQuizSpmOutcome } from "@/lib/ml-predictor";
import { cn } from "@/lib/utils";
import { HEART_REGEN_MS, useExamkuStore } from "@/store/use-examku-store";

const HEART_PRACTICE_POOL = [
  {
    q: "What is Ohm's Law relating voltage (V), current (I), and resistance (R)?",
    options: ["V = I × R", "V = I / R", "V = R / I", "V = I² × R"],
    correctIdx: 0,
  },
  {
    q: "Which organelle is the site of aerobic respiration (ATP production) in a cell?",
    options: ["Ribosome", "Mitochondrion", "Golgi apparatus", "Lysosome"],
    correctIdx: 1,
  },
  {
    q: "To convert temperature from °C to Kelvin (K), you add:",
    options: ["100", "212", "273.15", "373.15"],
    correctIdx: 2,
  },
  {
    q: "In a circuit, electrical power P is equal to:",
    options: ["I / R", "I² × R", "V / I", "R / V²"],
    correctIdx: 1,
  },
  {
    q: "Which plant tissue transports water and mineral salts from roots to leaves?",
    options: ["Phloem", "Cambium", "Xylem", "Epidermis"],
    correctIdx: 2,
  },
  {
    q: "If a 2 × 2 matrix [[a, b], [c, d]] has no inverse, then ad − bc equals:",
    options: ["1", "−1", "0", "2"],
    correctIdx: 2,
  },
];

export type QuizItem = {
  id: string;
  type: "SELECT" | "KBAT";
  inputMode?: "choice" | "typed" | "drawing";
  yearTag?: string;
  question: LocalizedText | string;
  diagramImage?: string;
  options: {
    id: string;
    text: LocalizedText | string;
    correct: boolean;
  }[];
  correctKeywords?: string[];
  drawingChecklist?: LocalizedText[];
  sampleAnswer?: LocalizedText | string;
  explanation: LocalizedText | string;
};

type SpmQuizRunnerProps = {
  title: LocalizedText | string;
  subjectId: string;
  chapterId?: string;
  form?: 4 | 5;
  lessonId?: string;
  drillKind?: "prediction" | "mrsm" | "sbp" | "school";
  questions: QuizItem[];
  diagramsLoading?: boolean;
  backHref: string;
  onFinishCustom?: () => void;
};

export const SpmQuizRunner = ({
  title,
  subjectId,
  chapterId,
  form = 4,
  lessonId,
  drillKind,
  questions,
  diagramsLoading = false,
  backHref,
  onFinishCustom,
}: SpmQuizRunnerProps) => {
  const router = useRouter();
  const { width, height } = useWindowSize();
  const {
    lang,
    hearts,
    lastHeartLostAt,
    points,
    chapterAttempts,
    completedLessonIds,
    drillAttempts,
    recordQuestionResult,
    recordAnswerOutcome,
    completeLesson,
    recordDrillResult,
    refillGuestHearts,
    earnHeartFromPractice,
    syncHeartRegen,
    hydrateProgressFromServer,
  } = useExamkuStore();

  const [regenSecondsLeft, setRegenSecondsLeft] = useState<number>(0);
  const [heartPracticeOpen, setHeartPracticeOpen] = useState(false);
  const [heartPracticeIdx, setHeartPracticeIdx] = useState(0);
  const [heartPracticeCorrect, setHeartPracticeCorrect] = useState(0);
  const [heartPracticePicked, setHeartPracticePicked] = useState<number | null>(null);

  useEffect(() => {
    void hydrateProgressFromServer();
    syncHeartRegen();
  }, [hydrateProgressFromServer, syncHeartRegen]);

  useEffect(() => {
    if (hearts >= MAX_HEARTS || !lastHeartLostAt) return;
    const tick = () => {
      syncHeartRegen();
      const elapsed = Date.now() - lastHeartLostAt;
      const remMs = HEART_REGEN_MS - (elapsed % HEART_REGEN_MS);
      setRegenSecondsLeft(Math.max(0, Math.ceil(remMs / 1000)));
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [hearts, lastHeartLostAt, syncHeartRegen]);

  const [correctAudio, , correctControls] = useAudio({ src: "/correct.wav" });
  const [incorrectAudio, , incorrectControls] = useAudio({
    src: "/incorrect.wav",
  });
  const [finishAudio] = useAudio({ src: "/finish.mp3", autoPlay: false });

  // Dynamic queue so wrong questions automatically reappear at the end (Duolingo style)
  const [queue, setQueue] = useState<QuizItem[]>(questions);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [typedAnswer, setTypedAnswer] = useState("");
  const [hasDrawing, setHasDrawing] = useState(false);
  const [drawingData, setDrawingData] = useState<DrawingData | null>(null);
  const [drawingResult, setDrawingResult] = useState<DrawingVerificationResult | null>(null);
  const [isGradingDrawing, setIsGradingDrawing] = useState(false);
  const [status, setStatus] = useState<"none" | "correct" | "wrong">("none");
  const [correctCount, setCorrectCount] = useState(0);
  const [requeuedIds, setRequeuedIds] = useState<Record<string, boolean>>({});
  const [finished, setFinished] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [loadingHelp, setLoadingHelp] = useState(false);
  const [helpCache, setHelpCache] = useState<
    Record<
      string,
      { patternToMemorize: string; formulas: string[]; steps: string[] }
    >
  >({});

  const currentQuestion = queue[activeIndex];
  const mode = currentQuestion?.inputMode ?? "choice";

  const progressPct =
    queue.length === 0 ? 0 : (activeIndex / queue.length) * 100;

  const canCheck =
    !isGradingDrawing &&
    (status !== "none" ||
      (mode === "choice" && !!selectedOptionId) ||
      (mode === "typed" && typedAnswer.trim().length > 0) ||
      (mode === "drawing" && hasDrawing));

  const correctChoice = currentQuestion?.options.find((o) => o.correct);
  const correctDisplay = currentQuestion?.sampleAnswer
    ? t(currentQuestion.sampleAnswer, lang)
    : correctChoice
      ? t(correctChoice.text, lang)
      : "";

  const advanceToNext = useCallback(
    (finalCorrectCount: number) => {
      const nextIdx = activeIndex + 1;
      if (nextIdx >= queue.length) {
        if (lessonId) {
          completeLesson(lessonId, questions.length * 10);
        }
        if (drillKind) {
          recordDrillResult({
            drillId: lessonId ?? `${subjectId}-${drillKind}`,
            subjectId,
            kind: drillKind,
            correct: Math.min(finalCorrectCount, questions.length),
            total: questions.length,
          });
        }
        setFinished(true);
      } else {
        setActiveIndex(nextIdx);
        setStatus("none");
        setSelectedOptionId(null);
        setTypedAnswer("");
        setHasDrawing(false);
        setDrawingData(null);
        setDrawingResult(null);
        setIsGradingDrawing(false);
        setHelpOpen(false);
      }
    },
    [
      activeIndex,
      completeLesson,
      drillKind,
      lessonId,
      questions.length,
      queue.length,
      recordDrillResult,
      subjectId,
    ]
  );

  const finalizeOutcome = useCallback(
    (isCorrect: boolean) => {
      if (!currentQuestion) return;
      if (chapterId && !drillKind) {
        recordQuestionResult({ subjectId, chapterId, form, isCorrect });
      } else {
        recordAnswerOutcome(isCorrect);
      }
      if (isCorrect) {
        void correctControls.play();
        setCorrectCount((c) => c + 1);
        setStatus("correct");
      } else {
        void incorrectControls.play();
        setStatus("wrong");
        if (!requeuedIds[currentQuestion.id]) {
          setRequeuedIds((prev) => ({ ...prev, [currentQuestion.id]: true }));
          setQueue((prev) => [...prev, currentQuestion]);
        }
      }
    },
    [
      chapterId,
      correctControls,
      currentQuestion,
      drillKind,
      form,
      incorrectControls,
      recordAnswerOutcome,
      recordQuestionResult,
      requeuedIds,
      subjectId,
    ]
  );

  const handleCheckOrContinue = useCallback(async () => {
    if (!currentQuestion || isGradingDrawing) return;

    // Both "correct" and "wrong" advance via CONTINUE
    if (status === "correct" || status === "wrong") {
      advanceToNext(correctCount);
      return;
    }

    let isCorrect = false;

    if (mode === "choice") {
      if (!selectedOptionId) return;
      const chosen = currentQuestion.options.find(
        (opt) => opt.id === selectedOptionId
      );
      if (!chosen) return;
      isCorrect = chosen.correct;
      finalizeOutcome(isCorrect);
      return;
    }

    if (mode === "typed") {
      const norm = typedAnswer.trim().toLowerCase();
      if (!norm) return;
      const kws = currentQuestion.correctKeywords ?? [];
      isCorrect =
        kws.length === 0
          ? norm.length >= 2
          : kws.some((k) => norm.includes(k.toLowerCase()));
      finalizeOutcome(isCorrect);
      return;
    }

    if (mode === "drawing") {
      if (!drawingData?.metrics.hasStroke) return;
      setIsGradingDrawing(true);

      let result: DrawingVerificationResult | null = null;
      try {
        if (drawingData.dataUrl) {
          const checklistText = (currentQuestion.drawingChecklist ?? []).map((c) =>
            t(c, lang)
          );
          const resp = await fetch("/api/grade-drawing", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              imageDataUrl: drawingData.dataUrl,
              questionText: t(currentQuestion.question, lang),
              sampleAnswer: currentQuestion.sampleAnswer
                ? t(currentQuestion.sampleAnswer, lang)
                : t(currentQuestion.explanation, lang),
              checklist: checklistText,
              notes: typedAnswer,
            }),
          });
          if (resp.ok) {
            const ai = (await resp.json()) as {
              available?: boolean;
              correct?: boolean;
              detected?: string;
              feedback?: string;
            };
            if (ai.available && typeof ai.correct === "boolean") {
              result = {
                isCorrect: ai.correct,
                verifierMode: "vision_ai",
                checks: [
                  {
                    passed: ai.correct,
                    label: {
                      en: ai.detected
                        ? `AI Vision detected: ${ai.detected}`
                        : "AI Vision visual grading",
                      ms: ai.detected
                        ? `AI Vision mengesan: ${ai.detected}`
                        : "Semakan visual AI",
                    },
                  },
                ],
                summary: {
                  en: ai.feedback ?? (ai.correct ? "Verified correct." : "Missing diagram elements."),
                  ms: ai.feedback ?? (ai.correct ? "Lukisan disahkan betul." : "Elemen rajah tidak lengkap."),
                },
              };
            }
          }
        }
      } catch {
        // Fallback smoothly to deterministic local canvas geometry verification
      }

      if (!result) {
        result = verifyDrawingLocally({
          questionId: currentQuestion.id,
          strokes: drawingData.strokes,
          metrics: drawingData.metrics,
          width: drawingData.width,
          height: drawingData.height,
          notes: typedAnswer,
          lang,
        });
      }

      setDrawingResult(result);
      setIsGradingDrawing(false);
      finalizeOutcome(result.isCorrect);
    }
  }, [
    advanceToNext,
    correctCount,
    currentQuestion,
    drawingData,
    finalizeOutcome,
    isGradingDrawing,
    lang,
    mode,
    selectedOptionId,
    status,
    typedAnswer,
  ]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (finished || !currentQuestion) return;
      if (
        e.key === "Enter" &&
        mode === "choice" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        if (canCheck) void handleCheckOrContinue();
      } else if (status === "none" && mode === "choice") {
        const idx = ["1", "2", "3", "4"].indexOf(e.key);
        if (idx !== -1 && currentQuestion.options[idx]) {
          setSelectedOptionId(currentQuestion.options[idx].id);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [canCheck, currentQuestion, finished, handleCheckOrContinue, mode, status]);

  if (finished || !currentQuestion) {
    const accuracy =
      questions.length > 0
        ? Math.min(100, Math.round((correctCount / questions.length) * 100))
        : 100;
    const xpEarned = Math.min(correctCount, questions.length) * 10 + questions.length * 5;
    const historicalReport = calculateStudentAnalysis(
      chapterAttempts,
      completedLessonIds,
      drillAttempts
    );
    const mlOutcome = predictQuizSpmOutcome({
      accuracyScore: accuracy,
      questionCount: questions.length,
      wrongAttemptsCount: Object.keys(requeuedIds).length,
      historicalReport,
    });

    return (
      <div className="flex min-h-screen flex-col justify-between bg-white dark:bg-[#131f24]">
        {correctAudio}
        {incorrectAudio}
        {finishAudio}
        <Confetti
          recycle={false}
          numberOfPieces={400}
          tweenDuration={8000}
          width={width}
          height={height}
        />

        <div className="mx-auto flex max-w-xl flex-1 flex-col items-center justify-center gap-6 px-6 py-12 text-center">
          <SubjectAvatar subjectId={subjectId} state="completed" size={112} />
          <h1 className="text-2xl font-extrabold text-neutral-800 dark:text-white lg:text-3xl">
            {t(UI_TEXT.quiz.completedTitle, lang)}
          </h1>
          <p className="text-sm font-semibold text-neutral-500">
            {t(title, lang)}
          </p>

          <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border-2 border-amber-300 bg-amber-50 p-4">
              <p className="text-xs font-bold uppercase text-amber-700">
                {t(UI_TEXT.quiz.totalXp, lang)}
              </p>
              <p className="mt-1 text-2xl font-extrabold text-amber-600">
                +{xpEarned}
              </p>
            </div>
            <div className="rounded-xl border-2 border-green-300 bg-green-50 p-4">
              <p className="text-xs font-bold uppercase text-green-700">
                {t(UI_TEXT.quiz.accuracyScore, lang)}
              </p>
              <p className="mt-1 text-2xl font-extrabold text-green-600">
                {accuracy}%
              </p>
            </div>
            <div className="rounded-xl border-2 border-indigo-300 bg-indigo-50 p-4">
              <p className="text-xs font-bold uppercase text-indigo-700">
                {lang === "ms" ? "Gred Sebenar SPM" : "Actual SPM Grade"}
              </p>
              <p className="mt-1 text-2xl font-extrabold text-indigo-600">
                {mlOutcome.actualGrade}
              </p>
            </div>
            <div className="rounded-xl border-2 border-rose-300 bg-rose-50 p-4">
              <p className="text-xs font-bold uppercase text-rose-700">
                {t(UI_TEXT.quiz.heartsLeft, lang)}
              </p>
              <p className="mt-1 text-2xl font-extrabold text-rose-600">
                {hearts}/{MAX_HEARTS}
              </p>
            </div>
          </div>

          <div className="w-full rounded-2xl border-2 border-sky-200 bg-sky-50/70 p-4 text-left dark:border-sky-800 dark:bg-sky-950/30">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wide text-sky-700 dark:text-sky-300">
                <Cpu className="h-4 w-4" />
                {lang === "ms"
                  ? "Ramalan Skor SPM (Machine Learning)"
                  : "Machine Learning SPM Projection"}
              </span>
              <span className="rounded-full bg-sky-600 px-3 py-0.5 text-xs font-extrabold text-white">
                {mlOutcome.predictedActualSpmPct}% • {lang === "ms" ? "Gred" : "Grade"}{" "}
                {mlOutcome.predictedActualSpmGrade}
              </span>
            </div>
            <p className="mt-2 text-xs font-semibold text-neutral-700 dark:text-slate-200">
              {t(mlOutcome.feedback, lang)}
            </p>
            <p className="mt-1 text-[11px] font-bold text-sky-700 dark:text-sky-400">
              {lang === "ms"
                ? `Keyakinan model: ${mlOutcome.confidencePct}% (±${mlOutcome.marginPct}% selang ramalan)`
                : `Model confidence: ${mlOutcome.confidencePct}% (±${mlOutcome.marginPct}% margin)`}
            </p>
          </div>
        </div>

        <footer className="border-t-2 bg-white px-6 py-5 dark:border-slate-700 dark:bg-[#1b2b34]">
          <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3">
            <Button
              variant="primaryOutline"
              size="lg"
              onClick={() => {
                setQueue(questions);
                setActiveIndex(0);
                setSelectedOptionId(null);
                setTypedAnswer("");
                setHasDrawing(false);
                setDrawingData(null);
                setDrawingResult(null);
                setIsGradingDrawing(false);
                setStatus("none");
                setCorrectCount(0);
                setRequeuedIds({});
                setFinished(false);
              }}
            >
              {t(UI_TEXT.quiz.practiceAgain, lang)}
            </Button>

            <div className="flex flex-wrap gap-3">
              <Button variant="super" size="lg" asChild>
                <Link href="/analysis">{t(UI_TEXT.quiz.viewAnalysis, lang)}</Link>
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => {
                  if (onFinishCustom) onFinishCustom();
                  else router.push(backHref);
                }}
              >
                {t(UI_TEXT.quiz.backToPath, lang)}
              </Button>
            </div>
          </div>
        </footer>
      </div>
    );
  }

  if (hearts <= 0 && status === "none") {
    const mins = Math.floor(regenSecondsLeft / 60);
    const secs = regenSecondsLeft % 60;
    const countdownStr = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    const practiceItem = HEART_PRACTICE_POOL[heartPracticeIdx % HEART_PRACTICE_POOL.length];

    if (heartPracticeOpen) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-white px-6 py-12 dark:bg-[#131f24]">
          <div className="w-full max-w-lg space-y-5 rounded-3xl border-2 border-emerald-200 bg-white p-7 shadow-sm dark:border-slate-700 dark:bg-[#1b2b34]">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold text-emerald-700">
                {lang === "ms"
                  ? `Latihan Nyawa (${heartPracticeIdx + 1}/3)`
                  : `Practice for +1 Heart (${heartPracticeIdx + 1}/3)`}
              </span>
              <span className="text-xs font-bold text-neutral-500">
                {heartPracticeCorrect}/2 {lang === "ms" ? "diperlukan" : "needed"}
              </span>
            </div>

            <h2 className="text-lg font-extrabold text-neutral-800 dark:text-white">
              {practiceItem.q}
            </h2>

            <div className="grid gap-2.5">
              {practiceItem.options.map((opt, idx) => {
                const isPicked = heartPracticePicked === idx;
                const showOk = heartPracticePicked !== null && idx === practiceItem.correctIdx;
                const showErr = isPicked && idx !== practiceItem.correctIdx;

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={heartPracticePicked !== null}
                    onClick={() => {
                      setHeartPracticePicked(idx);
                      const isOk = idx === practiceItem.correctIdx;
                      const nextCorrect = heartPracticeCorrect + (isOk ? 1 : 0);
                      if (isOk) setHeartPracticeCorrect(nextCorrect);

                      setTimeout(() => {
                        if (heartPracticeIdx + 1 >= 3) {
                          if (nextCorrect >= 2) {
                            earnHeartFromPractice();
                            setHeartPracticeOpen(false);
                            setHeartPracticeIdx(0);
                            setHeartPracticeCorrect(0);
                            setHeartPracticePicked(null);
                          } else {
                            setHeartPracticeIdx(0);
                            setHeartPracticeCorrect(0);
                            setHeartPracticePicked(null);
                          }
                        } else {
                          setHeartPracticeIdx((i) => i + 1);
                          setHeartPracticePicked(null);
                        }
                      }, 650);
                    }}
                    className={cn(
                      "rounded-xl border-2 p-3 text-left text-sm font-bold transition",
                      showOk
                        ? "border-green-500 bg-green-100 text-green-800"
                        : showErr
                          ? "border-rose-500 bg-rose-100 text-rose-800"
                          : "border-slate-200 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-[#131f24]"
                    )}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            <Button
              variant="ghost"
              size="sm"
              onClick={() => setHeartPracticeOpen(false)}
            >
              {lang === "ms" ? "Kembali" : "Back"}
            </Button>
          </div>
        </div>
      );
    }

    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-white px-6 py-12 text-center dark:bg-[#131f24]">
        <div className="w-full max-w-md space-y-5 rounded-3xl border-2 border-rose-200 bg-rose-50/70 p-8 shadow-sm dark:border-rose-900 dark:bg-[#1b2b34]">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-rose-100 text-rose-500 dark:bg-rose-950">
            <Heart className="h-9 w-9 fill-rose-500" />
          </div>
          <h1 className="text-2xl font-extrabold text-neutral-800 dark:text-white">
            {lang === "ms" ? "Nyawa Anda Habis!" : "You Ran Out of Hearts!"}
          </h1>
          <p className="text-sm font-medium text-neutral-600 dark:text-slate-300">
            {lang === "ms"
              ? `Anda mempunyai 0/${MAX_HEARTS} nyawa. Tunggu 10 minit untuk +1 nyawa, buat latihan ringkas, atau isi semula dengan 50 XP.`
              : `You have 0/${MAX_HEARTS} hearts left. Wait 10 mins per heart, do a quick 3-question practice for +1 heart, or refill with 50 XP (XP: ${points}).`}
          </p>

          <div className="rounded-xl border border-rose-200 bg-white px-4 py-2.5 text-xs font-extrabold text-rose-700 dark:border-slate-700 dark:bg-[#131f24] dark:text-rose-300">
            {lang === "ms"
              ? `+1 Nyawa seterusnya dalam: ${countdownStr}`
              : `Next +1 Heart in: ${countdownStr} (10 min / heart)`}
          </div>

          <div className="flex flex-col gap-3 pt-1">
            <Button
              variant="super"
              size="lg"
              onClick={() => {
                setHeartPracticeIdx(0);
                setHeartPracticeCorrect(0);
                setHeartPracticePicked(null);
                setHeartPracticeOpen(true);
              }}
            >
              {lang === "ms"
                ? "Latihan 3 Soalan (+1 Nyawa Percuma)"
                : "Practice 3 Questions (+1 Free Heart)"}
            </Button>

            <Button
              variant="secondary"
              size="lg"
              disabled={points < 50}
              onClick={() => refillGuestHearts()}
            >
              {lang === "ms"
                ? `Isi Semula ${MAX_HEARTS} Nyawa (50 XP)`
                : `Refill ${MAX_HEARTS} Hearts (50 XP)`}
            </Button>
            <Button
              variant="primaryOutline"
              size="lg"
              onClick={() => {
                if (onFinishCustom) onFinishCustom();
                else router.push(backHref);
              }}
            >
              {lang === "ms" ? "Keluar Kuiz" : "Exit Quiz"}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col justify-between bg-white dark:bg-[#131f24]">
      {correctAudio}
      {incorrectAudio}
      {finishAudio}

      <header className="mx-auto flex w-full max-w-4xl items-center justify-between gap-4 px-6 pt-8">
        <button
          type="button"
          onClick={() => (onFinishCustom ? onFinishCustom() : router.push(backHref))}
          className="text-slate-500 transition hover:opacity-75"
          aria-label="Exit quiz"
        >
          <X className="h-6 w-6" />
        </button>

        <Progress value={progressPct} className="h-3 flex-1" />

        <div className="flex items-center gap-3">
          <LangToggle compact />
          <div className="flex items-center font-bold text-rose-500">
            <Heart className="mr-1 h-5 w-5 fill-rose-500" />
            {hearts}
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-6 py-6">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-green-300 bg-green-50 px-3 py-1 text-xs font-bold text-green-700">
            {t(title, lang)}
          </span>
          {currentQuestion.yearTag && (
            <span className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
              {currentQuestion.yearTag}
            </span>
          )}
          {requeuedIds[currentQuestion.id] && activeIndex >= questions.length && (
            <span className="rounded-full border border-rose-300 bg-rose-50 px-3 py-1 text-xs font-extrabold text-rose-700">
              {lang === "ms" ? "Ulang Jawab (Salah Tadi)" : "Mistake Review"}
            </span>
          )}
        </div>

        {/* Subject-Themed Avatar + Inline SVG Visual Diagram */}
        <QuestionVisual
          questionId={currentQuestion.id}
          subjectId={subjectId}
          questionText={t(currentQuestion.question, lang)}
          diagramImage={
            currentQuestion.diagramImage ??
            questions.find((q) => q.id === currentQuestion.id)?.diagramImage
          }
          diagramLoading={
            diagramsLoading &&
            !(
              currentQuestion.diagramImage ??
              questions.find((q) => q.id === currentQuestion.id)?.diagramImage
            )
          }
          yearTag={currentQuestion.yearTag}
          avatarState={
            (status === "correct"
              ? "correct"
              : status === "wrong"
                ? "wrong"
                : requeuedIds[currentQuestion.id] && activeIndex >= questions.length
                  ? "review"
                  : (mode === "choice" && !!selectedOptionId) ||
                      (mode === "typed" && typedAnswer.trim().length > 0) ||
                      (mode === "drawing" && hasDrawing)
                    ? "ready"
                    : "thinking") satisfies AvatarExpression
          }
          lang={lang}
        />

        <h2 className="mb-3 text-lg font-bold leading-snug text-neutral-800 dark:text-white lg:text-2xl">
          {t(currentQuestion.question, lang)}
        </h2>

        {/* Step-by-Step Tutor Help Button & Guide */}
        <div className="mb-5">
          <button
            type="button"
            onClick={async () => {
              if (helpOpen) {
                setHelpOpen(false);
                return;
              }
              setHelpOpen(true);
              if (helpCache[currentQuestion.id] || loadingHelp) return;
              setLoadingHelp(true);
              try {
                const resp = await fetch("/api/question-help", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    question: t(currentQuestion.question, lang),
                    options: currentQuestion.options.map((o) => t(o.text, lang)),
                    subjectId,
                    lang,
                  }),
                });
                if (resp.ok) {
                  const json = (await resp.json()) as {
                    ok?: boolean;
                    patternToMemorize?: string;
                    formulas?: string[];
                    steps?: string[];
                  };
                  if (json.ok && json.patternToMemorize && json.steps) {
                    setHelpCache((prev) => ({
                      ...prev,
                      [currentQuestion.id]: {
                        patternToMemorize: json.patternToMemorize!,
                        formulas: json.formulas ?? [],
                        steps: json.steps!,
                      },
                    }));
                  }
                }
              } catch {
                // ignore network error
              } finally {
                setLoadingHelp(false);
              }
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border-2 border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-extrabold text-amber-800 transition hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200"
          >
            {loadingHelp ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <HelpCircle className="h-3.5 w-3.5" />
            )}
            {helpOpen
              ? lang === "ms"
                ? "Tutup Panduan Langkah"
                : "Hide Step-by-Step Help"
              : lang === "ms"
                ? "Bantuan: Cara Jawab Langkah Demi Langkah"
                : "Need Help? Step-by-Step Guide"}
          </button>

          {helpOpen && (
            <div className="mt-2.5 space-y-2.5 rounded-2xl border-2 border-amber-200 bg-amber-50/80 p-4 text-xs dark:border-amber-900 dark:bg-[#1b2b34]">
              {loadingHelp && !helpCache[currentQuestion.id] ? (
                <p className="font-bold text-amber-700 dark:text-amber-300">
                  {lang === "ms"
                    ? "Menyediakan panduan langkah demi langkah..."
                    : "Preparing step-by-step tutor guide..."}
                </p>
              ) : helpCache[currentQuestion.id] ? (
                <>
                  <div>
                    <p className="font-extrabold uppercase tracking-wide text-amber-800 dark:text-amber-300">
                      {lang === "ms"
                        ? "Cara Untuk Dihafal (Corak Soalan Ini)"
                        : "Method to Memorize"}
                    </p>
                    <p className="mt-0.5 font-semibold text-neutral-700 dark:text-slate-200">
                      {helpCache[currentQuestion.id].patternToMemorize}
                    </p>
                  </div>

                  {helpCache[currentQuestion.id].formulas.length > 0 && (
                    <div className="rounded-xl border border-amber-200 bg-white/90 p-2.5 font-mono text-[11px] font-bold text-indigo-700 dark:border-slate-700 dark:bg-[#131f24] dark:text-indigo-300">
                      {helpCache[currentQuestion.id].formulas.map((f, i) => (
                        <div key={i}>{f}</div>
                      ))}
                    </div>
                  )}

                  <div className="space-y-1">
                    <p className="font-extrabold uppercase tracking-wide text-amber-800 dark:text-amber-300">
                      {lang === "ms" ? "Langkah Penyelesaian" : "Step-by-Step"}
                    </p>
                    {helpCache[currentQuestion.id].steps.map((st, idx) => (
                      <p
                        key={idx}
                        className="font-medium text-neutral-700 dark:text-slate-200"
                      >
                        {st}
                      </p>
                    ))}
                  </div>
                </>
              ) : null}
            </div>
          )}
        </div>

        {/* Mode 1: Multiple Choice (Kertas 1) */}
        {mode === "choice" && (
          <div className="grid gap-3">
            {currentQuestion.options.map((opt, idx) => {
              const isSelected = selectedOptionId === opt.id;
              const showCorrect =
                (status === "correct" && isSelected) ||
                (status === "wrong" && opt.correct);
              const showWrong = status === "wrong" && isSelected && !opt.correct;

              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={status !== "none"}
                  onClick={() => setSelectedOptionId(opt.id)}
                  className={cn(
                    "flex items-center justify-between rounded-xl border-2 border-b-4 p-4 text-left transition hover:bg-slate-50 active:border-b-2 dark:border-slate-700 dark:hover:bg-[#1b2b34]",
                    isSelected &&
                      status === "none" &&
                      "border-sky-400 bg-sky-50 hover:bg-sky-50 dark:bg-sky-950/40",
                    showCorrect &&
                      "border-green-500 bg-green-100 text-green-800 hover:bg-green-100 dark:bg-emerald-950/60 dark:text-emerald-200",
                    showWrong &&
                      "border-rose-500 bg-rose-100 text-rose-800 hover:bg-rose-100 dark:bg-rose-950/60 dark:text-rose-200"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border-2 text-xs font-extrabold",
                        isSelected
                          ? "border-sky-400 text-sky-600"
                          : "border-neutral-200 text-neutral-500",
                        showCorrect && "border-green-500 text-green-700",
                        showWrong && "border-rose-500 text-rose-700"
                      )}
                    >
                      {idx + 1}
                    </span>
                    <span className="font-semibold text-neutral-700 dark:text-slate-100">
                      {t(opt.text, lang)}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Mode 2: Typed Answer (Kertas 2 Structured / Calculations) */}
        {mode === "typed" && (
          <div className="space-y-3">
            <textarea
              rows={4}
              disabled={status !== "none"}
              value={typedAnswer}
              onChange={(e) => setTypedAnswer(e.target.value)}
              placeholder={
                lang === "ms"
                  ? "Taip jawapan & jalan kerja anda di sini..."
                  : "Type your Kertas 2 answer & working here..."
              }
              className="w-full rounded-xl border-2 border-slate-300 bg-slate-50 p-4 text-sm font-medium outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-[#1b2b34] dark:text-white"
            />
          </div>
        )}

        {/* Mode 3: Drawing Canvas + Optional Label (Kertas 2 Graphs / Diagrams) */}
        {mode === "drawing" && (
          <div className="space-y-3">
            <DrawingPad
              key={`${currentQuestion.id}-${activeIndex}`}
              lang={lang}
              disabled={status !== "none" || isGradingDrawing}
              onDrawChange={setHasDrawing}
              onDataChange={setDrawingData}
            />
            <input
              type="text"
              disabled={status !== "none" || isGradingDrawing}
              value={typedAnswer}
              onChange={(e) => setTypedAnswer(e.target.value)}
              placeholder={
                lang === "ms"
                  ? "Nota / label tambahan rajah anda (pilihan)..."
                  : "Optional notes / labels for your diagram..."
              }
              className="w-full rounded-xl border-2 border-slate-200 px-3 py-2 text-xs font-medium outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-[#1b2b34] dark:text-white"
            />
          </div>
        )}

        {/* Automatic Canvas Geometry / Vision Verification Breakdown */}
        {status !== "none" && mode === "drawing" && drawingResult && (
          <div
            className={cn(
              "mt-5 space-y-2.5 rounded-xl border-2 p-4 text-xs",
              drawingResult.isCorrect
                ? "border-green-300 bg-green-50 text-green-900"
                : "border-rose-300 bg-rose-50 text-rose-900"
            )}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-extrabold uppercase tracking-wide">
                {drawingResult.verifierMode === "vision_ai"
                  ? lang === "ms"
                    ? "Semakan AI Vision Lukisan"
                    : "AI Vision Drawing Verification"
                  : lang === "ms"
                    ? "Semakan Automatik Geometri Kanvas"
                    : "Automatic Canvas Geometry Verification"}
              </span>
              <span className="font-bold">{t(drawingResult.summary, lang)}</span>
            </div>
            <ul className="space-y-1.5">
              {drawingResult.checks.map((chk, idx) => (
                <li
                  key={idx}
                  className={cn(
                    "flex items-center gap-2 rounded-lg border bg-white/90 px-3 py-1.5 font-bold",
                    chk.passed
                      ? "border-green-200 text-green-700"
                      : "border-rose-200 text-rose-700"
                  )}
                >
                  <span>{chk.passed ? "✓" : "✗"}</span>
                  <span>{t(chk.label, lang)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {status !== "none" && (
          <div className="mt-4 rounded-xl border-2 border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            <div className="mb-1 flex items-center gap-2 font-bold">
              <Lightbulb className="h-4 w-4 text-amber-600" />
              {t(UI_TEXT.quiz.explanation, lang)}
            </div>
            <p>{t(currentQuestion.explanation, lang)}</p>
          </div>
        )}
      </main>

      <footer
        className={cn(
          "border-t-2 px-6 py-5 transition-colors dark:border-slate-700",
          status === "correct" && "border-green-200 bg-green-100 dark:bg-emerald-950/60",
          status === "wrong" && "border-rose-200 bg-rose-100 dark:bg-rose-950/60"
        )}
      >
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3 font-bold">
            {status === "correct" && (
              <div className="flex items-center gap-2 text-green-700 dark:text-emerald-300">
                <CheckCircle2 className="h-7 w-7 shrink-0" />
                <span>{t(UI_TEXT.quiz.correctMsg, lang)}</span>
              </div>
            )}
            {status === "wrong" && (
              <div className="flex items-start gap-3 text-rose-700 dark:text-rose-300">
                <XCircle className="mt-0.5 h-7 w-7 shrink-0" />
                <div>
                  <p className="text-sm font-extrabold">
                    {lang === "ms" ? "Jawapan betul:" : "Correct solution:"}
                  </p>
                  <p className="text-sm font-semibold">{correctDisplay}</p>
                </div>
              </div>
            )}
          </div>

          <Button
            size="lg"
            disabled={!canCheck}
            variant={status === "wrong" ? "danger" : "secondary"}
            onClick={() => {
              void handleCheckOrContinue();
            }}
          >
            {isGradingDrawing
              ? lang === "ms"
                ? "Menyemak lukisan..."
                : "Checking drawing..."
              : status === "none"
                ? t(UI_TEXT.quiz.check, lang)
                : t(UI_TEXT.quiz.continueBtn, lang)}
          </Button>
        </div>
      </footer>
    </div>
  );
};
