import { type NextRequest, NextResponse } from "next/server";

import db from "@/db/drizzle";
import { lessons } from "@/db/schema";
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

  const data = await db.query.lessons.findMany();
  return NextResponse.json(data);
};

export const POST = async (req: NextRequest) => {
  const isAdmin = await getIsAdmin();
  if (!isAdmin) return unauthorized();

  const body = await readJsonBody<{
    title?: unknown;
    unitId?: unknown;
    order?: unknown;
  }>(req);
  if (!body) return badRequest();

  const title = sanitizeText(String(body.title ?? ""), 200);
  const unitId = parsePositiveInt(body.unitId);
  const order = parsePositiveInt(body.order);
  if (!title || !unitId || !order) return badRequest("Invalid lesson fields.");

  const data = await db
    .insert(lessons)
    .values({ title, unitId, order })
    .returning();

  return NextResponse.json(data[0]);
};
