import { eq } from "drizzle-orm";
import { NextResponse, type NextRequest } from "next/server";

import db from "@/db/drizzle";
import { courses } from "@/db/schema";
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
  { params }: { params: Promise<{ courseId: string }> }
) => {
  const isAdmin = await getIsAdmin();
  if (!isAdmin) return unauthorized();

  const id = parsePositiveInt((await params).courseId);
  if (!id) return badRequest("Invalid courseId.");

  const data = await db.query.courses.findFirst({ where: eq(courses.id, id) });
  if (!data) return notFound();
  return NextResponse.json(data);
};

export const PUT = async (
  req: NextRequest,
  { params }: { params: Promise<{ courseId: string }> }
) => {
  const isAdmin = await getIsAdmin();
  if (!isAdmin) return unauthorized();

  const id = parsePositiveInt((await params).courseId);
  if (!id) return badRequest("Invalid courseId.");

  const body = await readJsonBody<{ title?: unknown; imageSrc?: unknown }>(req);
  if (!body) return badRequest();

  const updates: Partial<{ title: string; imageSrc: string }> = {};
  if (typeof body.title === "string") {
    const cleanTitle = sanitizeText(body.title, 200);
    if (cleanTitle) updates.title = cleanTitle;
  }
  if (typeof body.imageSrc === "string") {
    const cleanImg = sanitizeText(body.imageSrc, 300);
    if (cleanImg) updates.imageSrc = cleanImg;
  }
  if (Object.keys(updates).length === 0) return badRequest("No valid fields.");

  const data = await db
    .update(courses)
    .set(updates)
    .where(eq(courses.id, id))
    .returning();

  if (!data[0]) return notFound();
  return NextResponse.json(data[0]);
};

export const DELETE = async (
  _req: NextRequest,
  { params }: { params: Promise<{ courseId: string }> }
) => {
  const isAdmin = await getIsAdmin();
  if (!isAdmin) return unauthorized();

  const id = parsePositiveInt((await params).courseId);
  if (!id) return badRequest("Invalid courseId.");

  const data = await db.delete(courses).where(eq(courses.id, id)).returning();
  if (!data[0]) return notFound();
  return NextResponse.json(data[0]);
};
