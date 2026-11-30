import { type NextRequest, NextResponse } from "next/server";

import db from "@/db/drizzle";
import { units } from "@/db/schema";
import { getIsAdmin } from "@/lib/admin";
import {
  badRequest,
  parsePositiveInt,
  readJsonBody,
  sanitizeText,
  unauthorized,
} from "@/lib/api-validation";

export const GET = async () => {
  const isAdmin = await getIsAdmin();
  if (!isAdmin) return unauthorized();

  const data = await db.query.units.findMany();
  return NextResponse.json(data);
};

export const POST = async (req: NextRequest) => {
  const isAdmin = await getIsAdmin();
  if (!isAdmin) return unauthorized();

  const body = await readJsonBody<{
    title?: unknown;
    description?: unknown;
    courseId?: unknown;
    order?: unknown;
  }>(req);
  if (!body) return badRequest();

  const title = sanitizeText(String(body.title ?? ""), 200);
  const description = sanitizeText(String(body.description ?? ""), 500);
  const courseId = parsePositiveInt(body.courseId);
  const order = parsePositiveInt(body.order);
  if (!title || !description || !courseId || !order) {
    return badRequest("Invalid unit fields.");
  }

  const data = await db
    .insert(units)
    .values({ title, description, courseId, order })
    .returning();

  return NextResponse.json(data[0]);
};
