import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";

import { MAX_HEARTS } from "@/constants";
import db from "@/db/drizzle";
import { examkuUserState } from "@/db/schema";
import { isVipQuotaUser } from "@/lib/ai-quota";

const DEV_MAX_HEARTS = 20;

export async function GET() {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ signedIn: false });
    }

    const maxHearts = isVipQuotaUser(userId) ? DEV_MAX_HEARTS : MAX_HEARTS;

    const rows = await db
      .select()
      .from(examkuUserState)
      .where(eq(examkuUserState.userId, userId))
      .limit(1);

    const row = rows[0];
    if (!row) {
      return NextResponse.json({
        signedIn: true,
        hearts: maxHearts,
        maxHearts,
        points: 0,
        completedLessonIds: [],
        chapterAttempts: {},
        drillAttempts: {},
      });
    }

    return NextResponse.json({
      signedIn: true,
      hearts: row.hearts,
      maxHearts,
      points: row.points,
      completedLessonIds: row.completedLessonIds ?? [],
      chapterAttempts: row.chapterAttempts ?? {},
      drillAttempts: row.drillAttempts ?? {},
    });
  } catch {
    return NextResponse.json({ signedIn: false }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ ok: false }, { status: 401 });
    }

    const body = (await req.json()) as {
      hearts?: number;
      points?: number;
      completedLessonIds?: string[];
      chapterAttempts?: Record<string, unknown>;
      drillAttempts?: Record<string, unknown>;
    };

    const maxHearts = isVipQuotaUser(userId) ? DEV_MAX_HEARTS : MAX_HEARTS;
    const hearts = Math.min(
      maxHearts,
      Math.max(0, Math.floor(Number(body.hearts ?? maxHearts)))
    );
    const points = Math.max(0, Math.floor(Number(body.points ?? 0)));
    const completedLessonIds = Array.isArray(body.completedLessonIds)
      ? body.completedLessonIds
      : [];
    const chapterAttempts =
      body.chapterAttempts && typeof body.chapterAttempts === "object"
        ? body.chapterAttempts
        : {};
    const drillAttempts =
      body.drillAttempts && typeof body.drillAttempts === "object"
        ? body.drillAttempts
        : {};

    await db
      .insert(examkuUserState)
      .values({
        userId,
        hearts,
        points,
        completedLessonIds,
        chapterAttempts,
        drillAttempts,
        updatedAt: new Date(),
      })
      .onConflictDoUpdate({
        target: examkuUserState.userId,
        set: {
          hearts,
          points,
          completedLessonIds,
          chapterAttempts,
          drillAttempts,
          updatedAt: new Date(),
        },
      });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
