import { type NextRequest, NextResponse } from "next/server";

import db from "@/db/drizzle";
import { courses } from "@/db/schema";
import { getIsAdmin } from "@/lib/admin";
import {
  badRequest,
  readJsonBody,
  sanitizeText,
  unauthorized,
} from "@/lib/api-validation";

export const GET = async () => {
  const isAdmin = await getIsAdmin();
  if (!isAdmin) return unauthorized();

  const data = await db.query.courses.findMany();
  return NextResponse.json(data);
};

export const POST = async (req: NextRequest) => {
  const isAdmin = await getIsAdmin();
  if (!isAdmin) return unauthorized();

  const body = await readJsonBody<{ title?: unknown; imageSrc?: unknown }>(req);
  if (!body) return badRequest();

  const title = sanitizeText(String(body.title ?? ""), 200);
  const imageSrc = sanitizeText(String(body.imageSrc ?? ""), 300);
  if (!title || !imageSrc) return badRequest("title and imageSrc are required.");

  const data = await db
    .insert(courses)
    .values({ title, imageSrc })
    .returning();

  return NextResponse.json(data[0]);
};
