import { and, eq, sql } from "drizzle-orm";

import db from "@/db/drizzle";
import { aiScanUsage } from "@/db/schema";

export const DAILY_AI_SCAN_LIMIT = 3;

export function getTodayDateKey(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kuala_Lumpur",
  }).format(new Date());
}

export async function getUserDailyAiQuota(userId: string) {
  const dateKey = getTodayDateKey();
  const rows = await db
    .select({ scanCount: aiScanUsage.scanCount })
    .from(aiScanUsage)
    .where(and(eq(aiScanUsage.userId, userId), eq(aiScanUsage.usageDate, dateKey)))
    .limit(1);

  const used = rows[0]?.scanCount ?? 0;
  return {
    used,
    limit: DAILY_AI_SCAN_LIMIT,
    remaining: Math.max(0, DAILY_AI_SCAN_LIMIT - used),
    dateKey,
  };
}

export async function consumeUserDailyAiQuota(userId: string) {
  const dateKey = getTodayDateKey();
  await db
    .insert(aiScanUsage)
    .values({
      userId,
      usageDate: dateKey,
      scanCount: 1,
      updatedAt: new Date(),
    })
    .onConflictDoUpdate({
      target: [aiScanUsage.userId, aiScanUsage.usageDate],
      set: {
        scanCount: sql`${aiScanUsage.scanCount} + 1`,
        updatedAt: new Date(),
      },
    });

  return getUserDailyAiQuota(userId);
}
