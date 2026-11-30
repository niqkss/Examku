import { eq } from "drizzle-orm";
import { NextResponse, type NextRequest } from "next/server";

import db from "@/db/drizzle";
import { challenges } from "@/db/schema";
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
  { params }: { params: Promise<{ challengeId: string }> }
) => {
  const isAdmin = await getIsAdmin();
  if (!isAdmin) return unauthorized();

  const id = parsePositiveInt((await params).challengeId);
  if (!id) return badRequest("Invalid challengeId.");

  const data = await db.query.challenges.findFirst({
    where: eq(challenges.id, id),
  });
  if (!data) return notFound();
  return NextResponse.json(data);
};

export const PUT = async (
  req: NextRequest,
  { params }: { params: Promise<{ challengeId: string }> }
) => {
  const isAdmin = await getIsAdmin();
  if (!isAdmin) return unauthorized();

  const id = parsePositiveInt((await params).challengeId);
  if (!id) return badRequest("Invalid challengeId.");

  const body = await readJsonBody<{
    lessonId?: unknown;
    type?: unknown;
    question?: unknown;
    order?: unknown;
  }>(req);
  if (!body) return badRequest();

  const updates: Partial<{
    lessonId: number;
    type: "SELECT" | "ASSIST";
    question: string;
    order: number;
  }> = {};
  if (body.lessonId !== undefined) {
    const v = parsePositiveInt(body.lessonId);
    if (v) updates.lessonId = v;
  }
  if (body.type === "SELECT" || body.type === "ASSIST") {
    updates.type = body.type;
  }
  if (typeof body.question === "string") {
    const v = sanitizeText(body.question, 1000);
    if (v) updates.question = v;
  }
  if (body.order !== undefined) {
    const v = parsePositiveInt(body.order);
    if (v) updates.order = v;
  }
  if (Object.keys(updates).length === 0) return badRequest("No valid fields.");

  const data = await db
    .update(challenges)
    .set(updates)
    .where(eq(challenges.id, id))
    .returning();

  if (!data[0]) return notFound();
  return NextResponse.json(data[0]);
};

export const DELETE = async (
  _req: NextRequest,
  { params }: { params: Promise<{ challengeId: string }> }
) => {
  const isAdmin = await getIsAdmin();
  if (!isAdmin) return unauthorized();

  const id = parsePositiveInt((await params).challengeId);
  if (!id) return badRequest("Invalid challengeId.");

  const data = await db
    .delete(challenges)
    .where(eq(challenges.id, id))
    .returning();

  if (!data[0]) return notFound();
  return NextResponse.json(data[0]);
};
