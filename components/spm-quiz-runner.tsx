"use client";

import { useCallback, useEffect, useState } from "react";

import { CheckCircle2, Heart, Lightbulb, X, XCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Confetti from "react-confetti";
import { useAudio, useWindowSize } from "react-use";

import { LangToggle } from "@/components/lang-toggle";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { MAX_HEARTS } from "@/constants";
import { t, UI_TEXT, type LocalizedText } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useExamkuStore } from "@/store/use-examku-store";

export type QuizItem = {
  id: string;
  type: "SELECT" | "KBAT";
  yearTag?: string;
  question: LocalizedText | string;
  options: {
    id: string;
    text: LocalizedText | string;
    correct: boolean;
  }[];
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
    recordQuestionResult,
    completeLesson,
    recordDrillResult,
  } = useExamkuStore();

  const [correctAudio, , correctControls] = useAudio({ src: "/correct.wav" });
  const [incorrectAudio, , incorrectControls] = useAudio({
    src: "/incorrect.wav",
  });
  const [finishAudio] = useAudio({ src: "/finish.mp3", autoPlay: false });

  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [status, setStatus] = useState<"none" | "correct" | "wrong">("none");
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentQuestion = questions[activeIndex];
  const progressPct =
    questions.length === 0 ? 0 : (activeIndex / questions.length) * 100;

  const handleCheckOrNext = useCallback(() => {
    if (!currentQuestion) return;

    if (status === "wrong") {
      setStatus("none");
      setSelectedOptionId(null);
      return;
    }

    if (status === "correct") {
      const nextIdx = activeIndex + 1;
      if (nextIdx >= questions.length) {
        if (lessonId) {
          completeLesson(lessonId, questions.length * 10);
        }
        if (drillKind) {
          recordDrillResult({
            drillId: lessonId ?? `${subjectId}-${drillKind}`,
            subjectId,
            kind: drillKind,
            correct: correctCount,
            total: questions.length,
          });
        }
        setFinished(true);
      } else {
        setActiveIndex(nextIdx);
        setStatus("none");
        setSelectedOptionId(null);
      }
      return;
    }

    if (!selectedOptionId) return;
    const chosen = currentQuestion.options.find(
      (opt) => opt.id === selectedOptionId
    );
    if (!chosen) return;

    const isCorrect = chosen.correct;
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
    }
  }, [
    activeIndex,
    chapterId,
    completeLesson,
    correctControls,
    correctCount,
    currentQuestion,
    drillKind,
    form,
    incorrectControls,
    lessonId,
    questions.length,
    recordDrillResult,
    recordQuestionResult,
    selectedOptionId,
    status,
    subjectId,
  ]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (finished || !currentQuestion) return;
      if (e.key === "Enter") {
        e.preventDefault();
        handleCheckOrNext();
      } else if (status === "none") {
        const idx = ["1", "2", "3", "4"].indexOf(e.key);
        if (idx !== -1 && currentQuestion.options[idx]) {
          setSelectedOptionId(currentQuestion.options[idx].id);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [currentQuestion, finished, handleCheckOrNext, status]);

  if (finished || !currentQuestion) {
    const accuracy =
      questions.length > 0
        ? Math.min(100, Math.round((correctCount / questions.length) * 100))
        : 100;
    const xpEarned = correctCount * 10 + questions.length * 5;

    return (
      <div className="flex min-h-screen flex-col justify-between bg-white">
        {finishAudio}
        <Confetti
          recycle={false}
          numberOfPieces={400}
          tweenDuration={8000}
          width={width}
          height={height}
        />

        <div className="mx-auto flex max-w-xl flex-1 flex-col items-center justify-center gap-6 px-6 py-12 text-center">
          <Image src="/finish.svg" alt="Finish" height={110} width={110} />
          <h1 className="text-2xl font-extrabold text-neutral-800 lg:text-3xl">
            {t(UI_TEXT.quiz.completedTitle, lang)}
          </h1>
          <p className="text-sm font-semibold text-neutral-500">
            {t(title, lang)}
          </p>

          <div className="grid w-full grid-cols-3 gap-3">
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
            <div className="rounded-xl border-2 border-rose-300 bg-rose-50 p-4">
              <p className="text-xs font-bold uppercase text-rose-700">
                {t(UI_TEXT.quiz.heartsLeft, lang)}
              </p>
              <p className="mt-1 text-2xl font-extrabold text-rose-600">
                {hearts}/{MAX_HEARTS}
              </p>
            </div>
          </div>
        </div>

        <footer className="border-t-2 bg-white px-6 py-5">
          <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3">
            <Button
              variant="primaryOutline"
              size="lg"
              onClick={() => {
                setActiveIndex(0);
                setSelectedOptionId(null);
                setStatus("none");
                setCorrectCount(0);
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
    <div className="flex min-h-screen flex-col justify-between bg-white">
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

      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-6 py-8">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-green-300 bg-green-50 px-3 py-1 text-xs font-bold text-green-700">
            {t(title, lang)}
          </span>
          {currentQuestion.yearTag && (
            <span className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
              {currentQuestion.yearTag}
            </span>
          )}
          <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700">
            {currentQuestion.type === "KBAT" ? "KBAT / HOTS" : "Objective"}
          </span>
        </div>

        <h2 className="mb-6 text-xl font-bold leading-snug text-neutral-800 lg:text-2xl">
          {t(currentQuestion.question, lang)}
        </h2>

        <div className="grid gap-3">
          {currentQuestion.options.map((opt, idx) => {
            const isSelected = selectedOptionId === opt.id;
            const showCorrect = status === "correct" && isSelected;
            const showWrong = status === "wrong" && isSelected;

            return (
              <button
                key={opt.id}
                type="button"
                disabled={status !== "none"}
                onClick={() => setSelectedOptionId(opt.id)}
                className={cn(
                  "flex items-center justify-between rounded-xl border-2 border-b-4 p-4 text-left transition hover:bg-slate-50 active:border-b-2",
                  isSelected &&
                    status === "none" &&
                    "border-sky-400 bg-sky-50 hover:bg-sky-50",
                  showCorrect &&
                    "border-green-500 bg-green-100 text-green-800 hover:bg-green-100",
                  showWrong &&
                    "border-rose-500 bg-rose-100 text-rose-800 hover:bg-rose-100"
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
                  <span className="font-semibold text-neutral-700">
                    {t(opt.text, lang)}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {status !== "none" && (
          <div className="mt-5 rounded-xl border-2 border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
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
          "border-t-2 px-6 py-5 transition-colors",
          status === "correct" && "border-green-200 bg-green-100",
          status === "wrong" && "border-rose-200 bg-rose-100"
        )}
      >
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-bold">
            {status === "correct" && (
              <span className="flex items-center gap-2 text-green-600">
                <CheckCircle2 className="h-6 w-6" />
                {t(UI_TEXT.quiz.correctMsg, lang)}
              </span>
            )}
            {status === "wrong" && (
              <span className="flex items-center gap-2 text-rose-600">
                <XCircle className="h-6 w-6" />
                {t(UI_TEXT.quiz.wrongMsg, lang)}
              </span>
            )}
          </div>

          <Button
            size="lg"
            disabled={!selectedOptionId}
            variant={
              status === "wrong"
                ? "danger"
                : status === "correct"
                  ? "secondary"
                  : "secondary"
            }
            onClick={handleCheckOrNext}
          >
            {status === "none" && t(UI_TEXT.quiz.check, lang)}
            {status === "wrong" && t(UI_TEXT.quiz.retry, lang)}
            {status === "correct" &&
              (activeIndex + 1 >= questions.length
                ? t(UI_TEXT.quiz.continueBtn, lang)
                : t(UI_TEXT.quiz.next, lang))}
          </Button>
        </div>
      </footer>
    </div>
  );
};
