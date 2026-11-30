import { NextResponse, type NextRequest } from "next/server";

import { parsePositiveInt, sanitizeText } from "./security";

export { parsePositiveInt, sanitizeText };

export async function readJsonBody<T extends Record<string, unknown>>(
  req: NextRequest
): Promise<T | null> {
  try {
    const parsed = (await req.json()) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return null;
    }
    return parsed as T;
  } catch {
    return null;
  }
}

export function badRequest(message = "Invalid request payload.") {
  return new NextResponse(message, { status: 400 });
}

export function unauthorized() {
  return new NextResponse("Unauthorized.", { status: 401 });
}

export function notFound() {
  return new NextResponse("Not found.", { status: 404 });
}
