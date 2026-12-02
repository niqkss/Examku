import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";

import { DAILY_AI_SCAN_LIMIT, getUserDailyAiQuota } from "@/lib/ai-quota";

export async function GET() {
  try {
    const { userId } = await auth();
    const hasGeminiKey = Boolean(process.env.GEMINI_API_KEY);

    if (!userId) {
      return NextResponse.json({
        signedIn: false,
        used: 0,
        limit: DAILY_AI_SCAN_LIMIT,
        remaining: 0,
        hasGeminiKey,
      });
    }

    const quota = await getUserDailyAiQuota(userId);
    return NextResponse.json({
      signedIn: true,
      ...quota,
      hasGeminiKey,
    });
  } catch {
    return NextResponse.json({
      signedIn: false,
      used: 0,
      limit: DAILY_AI_SCAN_LIMIT,
      remaining: 0,
      hasGeminiKey: Boolean(process.env.GEMINI_API_KEY),
    });
  }
}
