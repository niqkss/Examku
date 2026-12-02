import { relations } from "drizzle-orm";
import {
  boolean,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  serial,
  text,
  timestamp,
  unique,
} from "drizzle-orm/pg-core";

import { MAX_HEARTS } from "@/constants";

export const courses = pgTable("courses", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  imageSrc: text("image_src").notNull(),
});

export const coursesRelations = relations(courses, ({ many }) => ({
  userProgress: many(userProgress),
  units: many(units),
}));

export const units = pgTable("units", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(), // Unit 1
  description: text("description").notNull(), // Learn the basics of spanish
  courseId: integer("course_id")
    .references(() => courses.id, {
      onDelete: "cascade",
    })
    .notNull(),
  order: integer("order").notNull(),
});

export const unitsRelations = relations(units, ({ many, one }) => ({
  course: one(courses, {
    fields: [units.courseId],
    references: [courses.id],
  }),
  lessons: many(lessons),
}));

export const lessons = pgTable("lessons", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  unitId: integer("unit_id")
    .references(() => units.id, {
      onDelete: "cascade",
    })
    .notNull(),
  order: integer("order").notNull(),
});

export const lessonsRelations = relations(lessons, ({ one, many }) => ({
  unit: one(units, {
    fields: [lessons.unitId],
    references: [units.id],
  }),
  challenges: many(challenges),
}));

export const challengesEnum = pgEnum("type", ["SELECT", "ASSIST"]);

export const challenges = pgTable("challenges", {
  id: serial("id").primaryKey(),
  lessonId: integer("lesson_id")
    .references(() => lessons.id, {
      onDelete: "cascade",
    })
    .notNull(),
  type: challengesEnum("type").notNull(),
  question: text("question").notNull(),
  order: integer("order").notNull(),
});

export const challengesRelations = relations(challenges, ({ one, many }) => ({
  lesson: one(lessons, {
    fields: [challenges.lessonId],
    references: [lessons.id],
  }),
  challengeOptions: many(challengeOptions),
  challengeProgress: many(challengeProgress),
}));

export const challengeOptions = pgTable("challenge_options", {
  id: serial("id").primaryKey(),
  challengeId: integer("challenge_id")
    .references(() => challenges.id, {
      onDelete: "cascade",
    })
    .notNull(),
  text: text("text").notNull(),
  correct: boolean("correct").notNull(),
  imageSrc: text("image_src"),
  audioSrc: text("audio_src"),
});

export const challengeOptionsRelations = relations(
  challengeOptions,
  ({ one }) => ({
    challenge: one(challenges, {
      fields: [challengeOptions.challengeId],
      references: [challenges.id],
    }),
  })
);

export const challengeProgress = pgTable(
  "challenge_progress",
  {
    id: serial("id").primaryKey(),
    userId: text("user_id").notNull(),
    challengeId: integer("challenge_id")
      .references(() => challenges.id, {
        onDelete: "cascade",
      })
      .notNull(),
    completed: boolean("completed").notNull().default(false),
  },
  (t) => [unique().on(t.userId, t.challengeId)]
);

export const challengeProgressRelations = relations(
  challengeProgress,
  ({ one }) => ({
    challenge: one(challenges, {
      fields: [challengeProgress.challengeId],
      references: [challenges.id],
    }),
  })
);

export const userProgress = pgTable("user_progress", {
  userId: text("user_id").primaryKey(),
  userName: text("user_name").notNull().default("User"),
  userImageSrc: text("user_image_src").notNull().default("/examku-logo.png"),
  activeCourseId: integer("active_course_id").references(() => courses.id, {
    onDelete: "cascade",
  }),
  hearts: integer("hearts").notNull().default(MAX_HEARTS),
  points: integer("points").notNull().default(0),
});

export const userProgressRelations = relations(userProgress, ({ one }) => ({
  activeCourse: one(courses, {
    fields: [userProgress.activeCourseId],
    references: [courses.id],
  }),
}));

export const userSubscription = pgTable("user_subscription", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull().unique(),
  stripeCustomerId: text("stripe_customer_id").notNull().unique(),
  stripeSubscriptionId: text("stripe_subscription_id").notNull().unique(),
  stripePriceId: text("stripe_price_id").notNull(),
  stripeCurrentPeriodEnd: timestamp("stripe_current_period_end").notNull(),
});

// ---------------------------------------------------------------------------
// Examku SPM Papers, Questions & Student Attempts (PostgreSQL via Drizzle)
// ---------------------------------------------------------------------------

export const spmPapers = pgTable("spm_papers", {
  id: serial("id").primaryKey(),
  paperKey: text("paper_key").notNull().unique(),
  subjectId: text("subject_id").notNull(),
  subjectCode: text("subject_code").notNull(),
  year: integer("year").notNull(),
  titleEn: text("title_en").notNull(),
  titleMs: text("title_ms").notNull(),
  paperFocusEn: text("paper_focus_en").notNull(),
  paperFocusMs: text("paper_focus_ms").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const spmQuestions = pgTable("spm_questions", {
  id: serial("id").primaryKey(),
  paperId: integer("paper_id")
    .notNull()
    .references(() => spmPapers.id, { onDelete: "cascade" }),
  questionKey: text("question_key").notNull().unique(),
  paperSection: text("paper_section").notNull().default("K1"),
  questionNumber: integer("question_number").notNull(),
  inputMode: text("input_mode").notNull().default("mcq"),
  promptEn: text("prompt_en").notNull(),
  promptMs: text("prompt_ms").notNull(),
  optionsJson: jsonb("options_json").notNull().default([]),
  explanationEn: text("explanation_en").notNull(),
  explanationMs: text("explanation_ms").notNull(),
  marks: integer("marks").notNull().default(1),
});

export const spmPapersRelations = relations(spmPapers, ({ many }) => ({
  questions: many(spmQuestions),
}));

export const spmQuestionsRelations = relations(spmQuestions, ({ one }) => ({
  paper: one(spmPapers, {
    fields: [spmQuestions.paperId],
    references: [spmPapers.id],
  }),
}));

export const spmUserAttempts = pgTable("spm_user_attempts", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull(),
  paperKey: text("paper_key").notNull(),
  subjectId: text("subject_id").notNull(),
  score: integer("score").notNull(),
  totalMarks: integer("total_marks").notNull(),
  spmGrade: text("spm_grade").notNull(),
  completedAt: timestamp("completed_at").defaultNow().notNull(),
});

export const aiScanUsage = pgTable(
  "ai_scan_usage",
  {
    id: serial("id").primaryKey(),
    userId: text("user_id").notNull(),
    usageDate: text("usage_date").notNull(),
    scanCount: integer("scan_count").notNull().default(0),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => ({
    userDateUnique: unique("ai_scan_usage_user_date_unique").on(
      table.userId,
      table.usageDate
    ),
  })
);

export const userSchoolPapers = pgTable(
  "user_school_papers",
  {
    id: serial("id").primaryKey(),
    paperId: text("paper_id").notNull(),
    userId: text("user_id").notNull(),
    title: text("title").notNull(),
    schoolName: text("school_name").notNull(),
    subjectId: text("subject_id").notNull(),
    form: integer("form").notNull(),
    mode: text("mode").notNull().default("auto"),
    sourceFileName: text("source_file_name"),
    processingNote: text("processing_note"),
    questionsJson: jsonb("questions_json").notNull().default([]),
    diagramsJson: jsonb("diagrams_json").$type<Record<string, string>>().notNull().default({}),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => ({
    userPaperUnique: unique("user_school_papers_user_paper_unique").on(
      table.userId,
      table.paperId
    ),
  })
);

export const examkuUserState = pgTable("examku_user_state", {
  userId: text("user_id").primaryKey(),
  hearts: integer("hearts").notNull().default(MAX_HEARTS),
  points: integer("points").notNull().default(0),
  completedLessonIds: jsonb("completed_lesson_ids")
    .$type<string[]>()
    .notNull()
    .default([]),
  chapterAttempts: jsonb("chapter_attempts")
    .$type<Record<string, unknown>>()
    .notNull()
    .default({}),
  drillAttempts: jsonb("drill_attempts")
    .$type<Record<string, unknown>>()
    .notNull()
    .default({}),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
