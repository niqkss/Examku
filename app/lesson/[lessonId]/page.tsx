"use client";

import { use } from "react";

import Link from "next/link";

import { SpmQuizRunner } from "@/components/spm-quiz-runner";
import { Button } from "@/components/ui/button";
import { getLessonById } from "@/lib/spm-data";

type LessonIdPageProps = {
  params: Promise<{ lessonId: string }>;
};

export default function LessonIdPage({ params }: LessonIdPageProps) {
  const { lessonId } = use(params);
  const found = getLessonById(lessonId);

  if (!found) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
        <h1 className="text-2xl font-bold text-neutral-800">
          Lesson not found
        </h1>
        <Button asChild variant="secondary">
          <Link href="/learn">Back to Learn</Link>
        </Button>
      </div>
    );
  }

  return (
    <SpmQuizRunner
      title={found.lesson.title}
      subjectId={found.subject.id}
      chapterId={found.chapter.id}
      form={found.chapter.form}
      lessonId={found.lesson.id}
      questions={found.lesson.questions}
      backHref="/learn"
    />
  );
}
