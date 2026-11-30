import { eq } from "drizzle-orm";
import { NextResponse, type NextRequest } from "next/server";

import db from "@/db/drizzle";
import { units } from "@/db/schema";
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
  { params }: { params: Promise<{ unitId: string }> }
) => {
  const isAdmin = await getIsAdmin();
  if (!isAdmin) return unauthorized();

  const id = parsePositiveInt((await params).unitId);
  if (!id) return badRequest("Invalid unitId.");

  const data = await db.query.units.findFirst({ where: eq(units.id, id) });
  if (!data) return notFound();
  return NextResponse.json(data);
};

export const PUT = async (
  req: NextRequest,
  { params }: { params: Promise<{ unitId: string }> }
) => {
  const isAdmin = await getIsAdmin();
  if (!isAdmin) return unauthorized();

  const id = parsePositiveInt((await params).unitId);
  if (!id) return badRequest("Invalid unitId.");

  const body = await readJsonBody<{
    title?: unknown;
    description?: unknown;
    courseId?: unknown;
    order?: unknown;
  }>(req);
  if (!body) return badRequest();

  const updates: Partial<{
    title: string;
    description: string;
    courseId: number;
    order: number;
  }> = {};
  if (typeof body.title === "string") {
    const v = sanitizeText(body.title, 200);
    if (v) updates.title = v;
  }
  if (typeof body.description === "string") {
    const v = sanitizeText(body.description, 500);
    if (v) updates.description = v;
  }
  if (body.courseId !== undefined) {
    const v = parsePositiveInt(body.courseId);
    if (v) updates.courseId = v;
  }
  if (body.order !== undefined) {
    const v = parsePositiveInt(body.order);
    if (v) updates.order = v;
  }
  if (Object.keys(updates).length === 0) return badRequest("No valid fields.");

  const data = await db
    .update(units)
    .set(updates)
    .where(eq(units.id, id))
    .returning();

  if (!data[0]) return notFound();
  return NextResponse.json(data[0]);
};

export const DELETE = async (
  _req: NextRequest,
  { params }: { params: Promise<{ unitId: string }> }
) => {
  const isAdmin = await getIsAdmin();
  if (!isAdmin) return unauthorized();

  const id = parsePositiveInt((await params).unitId);
  if (!id) return badRequest("Invalid unitId.");

  const data = await db.delete(units).where(eq(units.id, id)).returning();
  if (!data[0]) return notFound();
  return NextResponse.json(data[0]);
};
