"use client";

import { SpmQuizRunner } from "@/components/spm-quiz-runner";
import { getSubjectById } from "@/lib/spm-data";
import { useExamkuStore } from "@/store/use-examku-store";

export default function LessonDefaultPage() {
  const { activeSubjectId, completedLessonIds } = useExamkuStore();
  const subject = getSubjectById(activeSubjectId);

  const nextChapter =
    subject.chapters.find((ch) =>
      ch.lessons.some((l) => !completedLessonIds.includes(l.id))
    ) ?? subject.chapters[0];

  const nextLesson =
    nextChapter.lessons.find((l) => !completedLessonIds.includes(l.id)) ??
    nextChapter.lessons[0];

  return (
    <SpmQuizRunner
      title={nextLesson.title}
      subjectId={subject.id}
      chapterId={nextChapter.id}
      form={nextChapter.form}
      lessonId={nextLesson.id}
      questions={nextLesson.questions}
      backHref="/learn"
    />
  );
}
