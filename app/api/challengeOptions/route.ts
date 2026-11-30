import { type NextRequest, NextResponse } from "next/server";

import db from "@/db/drizzle";
import { challengeOptions } from "@/db/schema";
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

  const data = await db.query.challengeOptions.findMany();
  return NextResponse.json(data);
};

export const POST = async (req: NextRequest) => {
  const isAdmin = await getIsAdmin();
  if (!isAdmin) return unauthorized();

  const body = await readJsonBody<{
    challengeId?: unknown;
    text?: unknown;
    correct?: unknown;
    imageSrc?: unknown;
    audioSrc?: unknown;
  }>(req);
  if (!body) return badRequest();

  const challengeId = parsePositiveInt(body.challengeId);
  const text = sanitizeText(String(body.text ?? ""), 500);
  const correct = typeof body.correct === "boolean" ? body.correct : null;
  const imageSrc =
    typeof body.imageSrc === "string" ? sanitizeText(body.imageSrc, 300) : null;
  const audioSrc =
    typeof body.audioSrc === "string" ? sanitizeText(body.audioSrc, 300) : null;

  if (!challengeId || !text || correct === null) {
    return badRequest("Invalid challenge option fields.");
  }

  const data = await db
    .insert(challengeOptions)
    .values({ challengeId, text, correct, imageSrc, audioSrc })
    .returning();

  return NextResponse.json(data[0]);
};
