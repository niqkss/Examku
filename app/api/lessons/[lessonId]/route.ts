import { eq } from "drizzle-orm";
import { NextResponse, type NextRequest } from "next/server";

import db from "@/db/drizzle";
import { lessons } from "@/db/schema";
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
  { params }: { params: Promise<{ lessonId: string }> }
) => {
  const isAdmin = await getIsAdmin();
  if (!isAdmin) return unauthorized();

  const id = parsePositiveInt((await params).lessonId);
  if (!id) return badRequest("Invalid lessonId.");

  const data = await db.query.lessons.findFirst({ where: eq(lessons.id, id) });
  if (!data) return notFound();
  return NextResponse.json(data);
};

export const PUT = async (
  req: NextRequest,
  { params }: { params: Promise<{ lessonId: string }> }
) => {
  const isAdmin = await getIsAdmin();
  if (!isAdmin) return unauthorized();

  const id = parsePositiveInt((await params).lessonId);
  if (!id) return badRequest("Invalid lessonId.");

  const body = await readJsonBody<{
    title?: unknown;
    unitId?: unknown;
    order?: unknown;
  }>(req);
  if (!body) return badRequest();

  const updates: Partial<{ title: string; unitId: number; order: number }> = {};
  if (typeof body.title === "string") {
    const v = sanitizeText(body.title, 200);
    if (v) updates.title = v;
  }
  if (body.unitId !== undefined) {
    const v = parsePositiveInt(body.unitId);
    if (v) updates.unitId = v;
  }
  if (body.order !== undefined) {
    const v = parsePositiveInt(body.order);
    if (v) updates.order = v;
  }
  if (Object.keys(updates).length === 0) return badRequest("No valid fields.");

  const data = await db
    .update(lessons)
    .set(updates)
    .where(eq(lessons.id, id))
    .returning();

  if (!data[0]) return notFound();
  return NextResponse.json(data[0]);
};

export const DELETE = async (
  _req: NextRequest,
  { params }: { params: Promise<{ lessonId: string }> }
) => {
  const isAdmin = await getIsAdmin();
  if (!isAdmin) return unauthorized();

  const id = parsePositiveInt((await params).lessonId);
  if (!id) return badRequest("Invalid lessonId.");

  const data = await db.delete(lessons).where(eq(lessons.id, id)).returning();
  if (!data[0]) return notFound();
  return NextResponse.json(data[0]);
};
