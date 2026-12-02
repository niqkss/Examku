import { and, desc, eq, inArray } from "drizzle-orm";
import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";

import db from "@/db/drizzle";
import { userSchoolPapers } from "@/db/schema";
import type { ParsedSchoolQuestion } from "@/lib/security";

const MAX_SAVED_PAPERS = 20;

export async function GET(req: Request) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ signedIn: false, papers: [] });
    }

    const { searchParams } = new URL(req.url);
    const paperId = searchParams.get("paperId");

    // Single-paper diagram fetch when launching Practice Quiz
    if (paperId) {
      const rows = await db
        .select({ diagramsJson: userSchoolPapers.diagramsJson })
        .from(userSchoolPapers)
        .where(
          and(
            eq(userSchoolPapers.userId, userId),
            eq(userSchoolPapers.paperId, paperId)
          )
        )
        .limit(1);

      return NextResponse.json({
        ok: true,
        diagrams: rows[0]?.diagramsJson ?? {},
      });
    }

    // Fast list query: omit heavy diagramsJson so all 20 papers load in <200ms
    const rows = await db
      .select({
        paperId: userSchoolPapers.paperId,
        title: userSchoolPapers.title,
        schoolName: userSchoolPapers.schoolName,
        subjectId: userSchoolPapers.subjectId,
        form: userSchoolPapers.form,
        mode: userSchoolPapers.mode,
        sourceFileName: userSchoolPapers.sourceFileName,
        processingNote: userSchoolPapers.processingNote,
        questionsJson: userSchoolPapers.questionsJson,
        createdAt: userSchoolPapers.createdAt,
      })
      .from(userSchoolPapers)
      .where(eq(userSchoolPapers.userId, userId))
      .orderBy(desc(userSchoolPapers.createdAt))
      .limit(MAX_SAVED_PAPERS);

    const papers = rows.map((r) => {
      const rawQuestions = (Array.isArray(r.questionsJson)
        ? r.questionsJson
        : []) as ParsedSchoolQuestion[];
      // Strip any legacy inline diagramImage from older rows so list payload stays tiny
      const lightQuestions = rawQuestions.map((q) => ({
        ...q,
        diagramImage: undefined,
      }));

      return {
        id: r.paperId,
        title: r.title,
        schoolName: r.schoolName,
        subjectId: r.subjectId,
        form: r.form === 4 ? 4 : r.form === 0 ? 0 : 5,
        createdAt: r.createdAt.toISOString(),
        status: "ready" as const,
        mode: (r.mode === "manual" ? "manual" : "auto") as "auto" | "manual",
        sourceFileName: r.sourceFileName ?? undefined,
        processingNote: r.processingNote ?? undefined,
        questions: lightQuestions,
      };
    });

    return NextResponse.json({ signedIn: true, papers });
  } catch {
    return NextResponse.json({ signedIn: false, papers: [] }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ ok: false, requireAuth: true }, { status: 401 });
    }

    const body = (await req.json()) as {
      id: string;
      title: string;
      schoolName: string;
      subjectId: string;
      form: 0 | 4 | 5;
      mode?: "auto" | "manual";
      sourceFileName?: string;
      processingNote?: string;
      questions: ParsedSchoolQuestion[];
    };

    if (!body?.id || !body?.title || !Array.isArray(body?.questions)) {
      return NextResponse.json({ ok: false, error: "Invalid paper payload." }, { status: 400 });
    }

    const diagramsMap: Record<string, string> = {};
    const lightQuestions = body.questions.map((q) => {
      if (q.diagramImage) {
        diagramsMap[q.id] = q.diagramImage;
      }
      return { ...q, diagramImage: undefined };
    });

    await db
      .insert(userSchoolPapers)
      .values({
        paperId: body.id,
        userId,
        title: body.title,
        schoolName: body.schoolName || "My School",
        subjectId: body.subjectId || "sejarah",
        form: body.form === 4 ? 4 : body.form === 0 ? 0 : 5,
        mode: body.mode === "manual" ? "manual" : "auto",
        sourceFileName: body.sourceFileName ?? null,
        processingNote: body.processingNote ?? null,
        questionsJson: lightQuestions,
        diagramsJson: diagramsMap,
      })
      .onConflictDoUpdate({
        target: [userSchoolPapers.userId, userSchoolPapers.paperId],
        set: {
          title: body.title,
          schoolName: body.schoolName || "My School",
          subjectId: body.subjectId || "sejarah",
          form: body.form === 4 ? 4 : body.form === 0 ? 0 : 5,
          processingNote: body.processingNote ?? null,
          questionsJson: lightQuestions,
          diagramsJson: diagramsMap,
        },
      });

    // Enforce max 20 saved papers per user (trim oldest beyond 20)
    const allIds = await db
      .select({ id: userSchoolPapers.id })
      .from(userSchoolPapers)
      .where(eq(userSchoolPapers.userId, userId))
      .orderBy(desc(userSchoolPapers.createdAt));

    if (allIds.length > MAX_SAVED_PAPERS) {
      const toDelete = allIds.slice(MAX_SAVED_PAPERS).map((r) => r.id);
      await db.delete(userSchoolPapers).where(inArray(userSchoolPapers.id, toDelete));
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Failed to save paper." }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ ok: false }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const paperId = searchParams.get("paperId");
    if (!paperId) {
      return NextResponse.json({ ok: false, error: "Missing paperId" }, { status: 400 });
    }

    await db
      .delete(userSchoolPapers)
      .where(
        and(
          eq(userSchoolPapers.userId, userId),
          eq(userSchoolPapers.paperId, paperId)
        )
      );

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
