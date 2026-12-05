import { sql } from "drizzle-orm";
import { tests } from "@/lib/db/schema";

/** Only published quizzes whose optional publication time has arrived. */
export function publicDbTestWhere(now = new Date()) {
  // SQLite timestamp columns hold Unix seconds, not JavaScript milliseconds.
  const epochSeconds = Math.floor(now.getTime() / 1000);
  if (!Number.isSafeInteger(epochSeconds)) throw new TypeError("Invalid publication clock");
  return sql`(${tests.status} = ${"published"} AND (${tests.publishedAt} IS NULL OR ${tests.publishedAt} <= ${epochSeconds}))`;
}
