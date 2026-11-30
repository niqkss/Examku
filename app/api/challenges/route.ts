import { type NextRequest, NextResponse } from "next/server";

import db from "@/db/drizzle";
import { challenges } from "@/db/schema";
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

  const data = await db.query.challenges.findMany();
  return NextResponse.json(data);
};

export const POST = async (req: NextRequest) => {
  const isAdmin = await getIsAdmin();
  if (!isAdmin) return unauthorized();

  const body = await readJsonBody<{
    lessonId?: unknown;
    type?: unknown;
    question?: unknown;
    order?: unknown;
  }>(req);
  if (!body) return badRequest();

  const lessonId = parsePositiveInt(body.lessonId);
  const order = parsePositiveInt(body.order);
  const type = body.type === "SELECT" || body.type === "ASSIST" ? body.type : null;
  const question = sanitizeText(String(body.question ?? ""), 1000);

  if (!lessonId || !order || !type || !question) {
    return badRequest("Invalid challenge fields.");
  }

  const data = await db
    .insert(challenges)
    .values({ lessonId, type, question, order })
    .returning();

  return NextResponse.json(data[0]);
};
