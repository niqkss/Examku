import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

import db from "@/db/drizzle";
import { spmPapers, spmQuestions } from "@/db/schema";
import { ALL_PAST_YEAR_SPM_PAPERS } from "@/lib/spm-past-years";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const subjectId = searchParams.get("subjectId");

  try {
    const dbPapers = subjectId
      ? await db
          .select()
          .from(spmPapers)
          .where(eq(spmPapers.subjectId, subjectId))
      : await db.select().from(spmPapers);

    if (dbPapers.length > 0) {
      return NextResponse.json({
        source: "postgresql",
        count: dbPapers.length,
        papers: dbPapers,
      });
    }
  } catch {
    // Table may not be pushed yet via `pnpm db:push` or DATABASE_URL unset — fall back cleanly.
  }

  const SUBJECT_CODES: Record<string, string> = {
    sejarah: "1249",
    matematik: "1449",
    physics: "4531",
    chemistry: "4541",
    biology: "4551",
    addmaths: "3472",
  };

  const staticPapers = subjectId
    ? ALL_PAST_YEAR_SPM_PAPERS.filter((p) => p.subjectId === subjectId)
    : ALL_PAST_YEAR_SPM_PAPERS;

  return NextResponse.json({
    source: "static-ts-fallback",
    count: staticPapers.length,
    papers: staticPapers.map((p) => ({
      paperKey: p.id,
      subjectId: p.subjectId,
      subjectCode: SUBJECT_CODES[p.subjectId] ?? "0000",
      year: p.year,
      titleEn: p.title.en,
      titleMs: p.title.ms,
      paperFocusEn: p.paperFocus.en,
      paperFocusMs: p.paperFocus.ms,
      questionCount: p.questions.length,
      paper2Count: p.paper2Sections?.length ?? 0,
    })),
  });
}

type CreatePaperPayload = {
  paperKey: string;
  subjectId: string;
  subjectCode: string;
  year: number;
  titleEn: string;
  titleMs: string;
  paperFocusEn: string;
  paperFocusMs: string;
  questions?: Array<{
    questionKey: string;
    paperSection?: string;
    questionNumber: number;
    inputMode?: string;
    promptEn: string;
    promptMs: string;
    optionsJson?: unknown[];
    explanationEn: string;
    explanationMs: string;
    marks?: number;
  }>;
};

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as CreatePaperPayload;
    if (!body?.paperKey || !body?.subjectId || !body?.year || !body?.titleEn) {
      return NextResponse.json(
        { error: "Missing required paper fields (paperKey, subjectId, year, titleEn)" },
        { status: 400 }
      );
    }

    const [insertedPaper] = await db
      .insert(spmPapers)
      .values({
        paperKey: body.paperKey,
        subjectId: body.subjectId,
        subjectCode: body.subjectCode ?? "0000",
        year: Number(body.year),
        titleEn: body.titleEn,
        titleMs: body.titleMs ?? body.titleEn,
        paperFocusEn: body.paperFocusEn ?? "",
        paperFocusMs: body.paperFocusMs ?? body.paperFocusEn ?? "",
      })
      .returning();

    if (body.questions?.length && insertedPaper) {
      await db.insert(spmQuestions).values(
        body.questions.map((q) => ({
          paperId: insertedPaper.id,
          questionKey: q.questionKey,
          paperSection: q.paperSection ?? "K1",
          questionNumber: q.questionNumber,
          inputMode: q.inputMode ?? "mcq",
          promptEn: q.promptEn,
          promptMs: q.promptMs ?? q.promptEn,
          optionsJson: q.optionsJson ?? [],
          explanationEn: q.explanationEn,
          explanationMs: q.explanationMs ?? q.explanationEn,
          marks: q.marks ?? 1,
        }))
      );
    }

    return NextResponse.json({ created: insertedPaper }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Database write error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
