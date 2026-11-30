"use client";

import { useCallback, useEffect, useState } from "react";

import { CheckCircle2, Cpu, Heart, Lightbulb, X, XCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Confetti from "react-confetti";
import { useAudio, useWindowSize } from "react-use";

import { DrawingPad, type DrawingMetrics } from "@/components/drawing-pad";
import { LangToggle } from "@/components/lang-toggle";
import { QuestionVisual } from "@/components/question-visual";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { MAX_HEARTS } from "@/constants";
import { calculateStudentAnalysis } from "@/lib/analysis";
import { t, UI_TEXT, type LocalizedText } from "@/lib/i18n";
import { predictQuizSpmOutcome } from "@/lib/ml-predictor";
import { cn } from "@/lib/utils";
import { useExamkuStore } from "@/store/use-examku-store";

export type QuizItem = {
  id: string;
  type: "SELECT" | "KBAT";
  inputMode?: "choice" | "typed" | "drawing";
  yearTag?: string;
  question: LocalizedText | string;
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
  backHref,
  onFinishCustom,
}: SpmQuizRunnerProps) => {
  const router = useRouter();
  const { width, height } = useWindowSize();
  const {
    lang,
    hearts,
    chapterAttempts,
    completedLessonIds,
    drillAttempts,
    recordQuestionResult,
    completeLesson,
    recordDrillResult,
  } = useExamkuStore();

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
  const [drawingMetrics, setDrawingMetrics] = useState<DrawingMetrics>({
    hasStroke: false,
    strokeCount: 0,
    inkLength: 0,
    coveragePct: 0,
  });
  const [checkedRubric, setCheckedRubric] = useState<Record<number, boolean>>({});
  const [incompleteDrawingMsg, setIncompleteDrawingMsg] = useState(false);
  const [status, setStatus] = useState<"none" | "review" | "correct" | "wrong">("none");
  const [correctCount, setCorrectCount] = useState(0);
  const [requeuedIds, setRequeuedIds] = useState<Record<string, boolean>>({});
  const [finished, setFinished] = useState(false);

  const currentQuestion = queue[activeIndex];
  const mode = currentQuestion?.inputMode ?? "choice";

  const progressPct =
    queue.length === 0 ? 0 : (activeIndex / queue.length) * 100;

  const activeChecklist = currentQuestion?.drawingChecklist ?? [
    {
      en: "Core atoms, curve/axes, or geometric structure drawn clearly",
      ms: "Atom utama, paksi/lengkung atau struktur geometri dilukis jelas",
    },
    {
      en: "All arrows, bonds, or solid/dashed lines match the SPM scheme",
      ms: "Semua anak panah, ikatan atau garisan penuh/putus menepati skema SPM",
    },
    {
      en: "Required labels, charges, brackets, or coordinates are included",
      ms: "Label, cas, kurungan siku atau koordinat yang diperlukan lengkap",
    },
  ];
  const allRubricChecked =
    activeChecklist.length > 0 &&
    activeChecklist.every((_, idx) => Boolean(checkedRubric[idx]));

  const canCheck =
    (status !== "none" && status !== "review") ||
    (mode === "choice" && !!selectedOptionId) ||
    (mode === "typed" && typedAnswer.trim().length > 0) ||
    (mode === "drawing" && status === "none" && hasDrawing);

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
        setDrawingMetrics({ hasStroke: false, strokeCount: 0, inkLength: 0, coveragePct: 0 });
        setCheckedRubric({});
        setIncompleteDrawingMsg(false);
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
      recordQuestionResult,
      requeuedIds,
      subjectId,
    ]
  );

  const handleCheckOrContinue = useCallback(() => {
    if (!currentQuestion) return;

    // Both "correct" and "wrong" now advance via CONTINUE!
    if (status === "correct" || status === "wrong") {
      advanceToNext(correctCount);
      return;
    }

    if (status === "review") return;

    let isCorrect = false;

    if (mode === "choice") {
      if (!selectedOptionId) return;
      const chosen = currentQuestion.options.find(
        (opt) => opt.id === selectedOptionId
      );
      if (!chosen) return;
      isCorrect = chosen.correct;
    } else if (mode === "typed") {
      const norm = typedAnswer.trim().toLowerCase();
      if (!norm) return;
      const kws = currentQuestion.correctKeywords ?? [];
      isCorrect =
        kws.length === 0
          ? norm.length >= 2
          : kws.some((k) => norm.includes(k.toLowerCase()));
    } else if (mode === "drawing") {
      // Never auto-pass drawing: reject minimal doodles first, then enforce SPM Skema verification!
      if (!drawingMetrics.hasStroke || drawingMetrics.strokeCount < 4 || drawingMetrics.inkLength < 150) {
        setIncompleteDrawingMsg(true);
        finalizeOutcome(false);
        return;
      }
      setIncompleteDrawingMsg(false);
      setCheckedRubric({});
      setStatus("review");
      return;
    }

    finalizeOutcome(isCorrect);
  }, [
    advanceToNext,
    correctCount,
    currentQuestion,
    drawingMetrics.hasStroke,
    drawingMetrics.inkLength,
    drawingMetrics.strokeCount,
    finalizeOutcome,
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
        if (canCheck) handleCheckOrContinue();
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
        {finishAudio}
        <Confetti
          recycle={false}
          numberOfPieces={400}
          tweenDuration={8000}
          width={width}
          height={height}
        />

        <div className="mx-auto flex max-w-xl flex-1 flex-col items-center justify-center gap-6 px-6 py-12 text-center">
          <Image src="/octopus-study.png" alt="Examku Octopus" height={120} width={120} />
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
                setDrawingMetrics({ hasStroke: false, strokeCount: 0, inkLength: 0, coveragePct: 0 });
                setCheckedRubric({});
                setIncompleteDrawingMsg(false);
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

  return (
    <div className="flex min-h-screen flex-col justify-between bg-white dark:bg-[#131f24]">
      {correctAudio}
      {incorrectAudio}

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

        {/* Attractive Visual Diagram / Octopus Buddy */}
        <QuestionVisual
          questionId={currentQuestion.id}
          subjectId={subjectId}
          yearTag={currentQuestion.yearTag}
          lang={lang}
        />

        <h2 className="mb-5 text-lg font-bold leading-snug text-neutral-800 dark:text-white lg:text-2xl">
          {t(currentQuestion.question, lang)}
        </h2>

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
              disabled={status !== "none"}
              onDrawChange={setHasDrawing}
              onMetricsChange={setDrawingMetrics}
            />
            <input
              type="text"
              disabled={status !== "none"}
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

        {/* Interactive SPM Skema Audit for Drawing Questions */}
        {status === "review" && mode === "drawing" && (
          <div className="mt-5 space-y-3 rounded-2xl border-2 border-sky-300 bg-sky-50/90 p-5 text-sm dark:border-sky-800 dark:bg-sky-950/40">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-extrabold text-sky-900 dark:text-sky-200">
                {lang === "ms"
                  ? "Semak Lukisan Anda Mengikut Skema Rasmi SPM:"
                  : "Verify Your Diagram Against Official SPM Skema:"}
              </p>
              <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-sky-700 dark:bg-slate-900 dark:text-sky-300">
                {drawingMetrics.strokeCount}{" "}
                {lang === "ms" ? "garisan dilukis" : "strokes drawn"} •{" "}
                {drawingMetrics.coveragePct}%{" "}
                {lang === "ms" ? "kawasan" : "area"}
              </span>
            </div>

            {correctDisplay && (
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs font-semibold text-amber-950">
                <span className="font-extrabold">
                  {lang === "ms" ? "Rujukan Skema: " : "Skema Reference: "}
                </span>
                {correctDisplay}
              </div>
            )}

            <div className="space-y-2">
              {activeChecklist.map((item, idx) => (
                <label
                  key={idx}
                  className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-sky-200 bg-white p-3 text-xs font-bold text-neutral-800 hover:bg-sky-50/50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                >
                  <input
                    type="checkbox"
                    checked={Boolean(checkedRubric[idx])}
                    onChange={(e) =>
                      setCheckedRubric((prev) => ({
                        ...prev,
                        [idx]: e.target.checked,
                      }))
                    }
                    className="mt-0.5 h-4 w-4 accent-green-600"
                  />
                  <span>{t(item, lang)}</span>
                </label>
              ))}
            </div>

            <div className="flex flex-wrap justify-end gap-2 pt-2">
              <Button
                type="button"
                size="sm"
                variant="dangerOutline"
                onClick={() => finalizeOutcome(false)}
              >
                {lang === "ms"
                  ? "Ada Unsur Tertinggal / Salah (Ulang Semula)"
                  : "Missing / Wrong Element (Redraw Later)"}
              </Button>
              <Button
                type="button"
                size="sm"
                variant="secondary"
                disabled={!allRubricChecked}
                onClick={() => finalizeOutcome(true)}
              >
                {lang === "ms"
                  ? "Semua Syarat Skema Lengkap (+Markah)"
                  : "All Checked Elements Correct (+Mark)"}
              </Button>
            </div>
          </div>
        )}

        {(status === "correct" || status === "wrong") && (
          <div className="mt-5 rounded-xl border-2 border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            <div className="mb-1 flex items-center gap-2 font-bold">
              <Lightbulb className="h-4 w-4 text-amber-600" />
              {t(UI_TEXT.quiz.explanation, lang)}
            </div>
            {incompleteDrawingMsg && (
              <p className="mb-1.5 font-extrabold text-rose-700">
                {lang === "ms"
                  ? "Lukisan terlalu ringkas / tidak lengkap (kurang unsur rajah atau label wajib)."
                  : "Sketch too brief or incomplete — full SPM diagrams require structure, bonds/axes, and labels."}
              </p>
            )}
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
            {status === "review" && (
              <p className="text-xs font-bold text-sky-700 dark:text-sky-300">
                {lang === "ms"
                  ? "Tandakan semua kotak skema di atas atau pilih 'Ada Unsur Tertinggal' untuk teruskan."
                  : "Verify all Skema boxes above or choose 'Missing / Wrong Element' to grade your drawing."}
              </p>
            )}
          </div>

          {status !== "review" && (
            <Button
              size="lg"
              disabled={!canCheck}
              variant={status === "wrong" ? "danger" : "secondary"}
              onClick={handleCheckOrContinue}
            >
              {status === "none"
                ? t(UI_TEXT.quiz.check, lang)
                : t(UI_TEXT.quiz.continueBtn, lang)}
            </Button>
          )}
        </div>
      </footer>
    </div>
  );
};
