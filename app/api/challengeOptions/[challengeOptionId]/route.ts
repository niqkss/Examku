import { eq } from "drizzle-orm";
import { NextResponse, type NextRequest } from "next/server";

import db from "@/db/drizzle";
import { challengeOptions } from "@/db/schema";
import { getIsAdmin } from "@/lib/admin";
import {
  badRequest,
  notFound,
  parsePositiveInt,
  readJsonBody,
  sanitizeText,
  unauthorized,
} from "@/lib/api-validation";

export const GET = async (
  _req: NextRequest,
  { params }: { params: Promise<{ challengeOptionId: string }> }
) => {
  const isAdmin = await getIsAdmin();
  if (!isAdmin) return unauthorized();

  const id = parsePositiveInt((await params).challengeOptionId);
  if (!id) return badRequest("Invalid challengeOptionId.");

  const data = await db.query.challengeOptions.findFirst({
    where: eq(challengeOptions.id, id),
  });
  if (!data) return notFound();
  return NextResponse.json(data);
};

export const PUT = async (
  req: NextRequest,
  { params }: { params: Promise<{ challengeOptionId: string }> }
) => {
  const isAdmin = await getIsAdmin();
  if (!isAdmin) return unauthorized();

  const id = parsePositiveInt((await params).challengeOptionId);
  if (!id) return badRequest("Invalid challengeOptionId.");

  const body = await readJsonBody<{
    challengeId?: unknown;
    text?: unknown;
    correct?: unknown;
    imageSrc?: unknown;
    audioSrc?: unknown;
  }>(req);
  if (!body) return badRequest();

  const updates: Partial<{
    challengeId: number;
    text: string;
    correct: boolean;
    imageSrc: string | null;
    audioSrc: string | null;
  }> = {};
  if (body.challengeId !== undefined) {
    const v = parsePositiveInt(body.challengeId);
    if (v) updates.challengeId = v;
  }
  if (typeof body.text === "string") {
    const v = sanitizeText(body.text, 500);
    if (v) updates.text = v;
  }
  if (typeof body.correct === "boolean") {
    updates.correct = body.correct;
  }
  if (body.imageSrc !== undefined) {
    updates.imageSrc =
      typeof body.imageSrc === "string"
        ? sanitizeText(body.imageSrc, 300)
        : null;
  }
  if (body.audioSrc !== undefined) {
    updates.audioSrc =
      typeof body.audioSrc === "string"
        ? sanitizeText(body.audioSrc, 300)
        : null;
  }
  if (Object.keys(updates).length === 0) return badRequest("No valid fields.");

  const data = await db
    .update(challengeOptions)
    .set(updates)
    .where(eq(challengeOptions.id, id))
    .returning();

  if (!data[0]) return notFound();
  return NextResponse.json(data[0]);
};

export const DELETE = async (
  _req: NextRequest,
  { params }: { params: Promise<{ challengeOptionId: string }> }
) => {
  const isAdmin = await getIsAdmin();
  if (!isAdmin) return unauthorized();

  const id = parsePositiveInt((await params).challengeOptionId);
  if (!id) return badRequest("Invalid challengeOptionId.");

  const data = await db
    .delete(challengeOptions)
    .where(eq(challengeOptions.id, id))
    .returning();

  if (!data[0]) return notFound();
  return NextResponse.json(data[0]);
};
