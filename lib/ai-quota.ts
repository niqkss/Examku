import { and, eq, sql } from "drizzle-orm";

import db from "@/db/drizzle";
import { aiScanUsage } from "@/db/schema";

export const DAILY_AI_SCAN_LIMIT = 3;
export const VIP_AI_SCAN_LIMIT = 50;

export function isVipQuotaUser(userId: string): boolean {
  const raw = process.env.AI_VIP_USER_IDS ?? "";
  if (!raw.trim()) return false;
  const vipIds = raw
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean);
  return vipIds.includes(userId);
}

export function getTodayDateKey(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kuala_Lumpur",
  }).format(new Date());
}

export async function getUserDailyAiQuota(userId: string) {
  const dateKey = getTodayDateKey();
  const isVip = isVipQuotaUser(userId);
  const limit = isVip ? VIP_AI_SCAN_LIMIT : DAILY_AI_SCAN_LIMIT;

  const rows = await db
    .select({ scanCount: aiScanUsage.scanCount })
    .from(aiScanUsage)
    .where(and(eq(aiScanUsage.userId, userId), eq(aiScanUsage.usageDate, dateKey)))
    .limit(1);

  const used = rows[0]?.scanCount ?? 0;
  return {
    used,
    limit,
    remaining: Math.max(0, limit - used),
    dateKey,
    isVip,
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
