import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import { expect, it } from "vitest";
import { publicDbTestWhere } from "@/lib/db/public-tests";
import { tests } from "@/lib/db/schema";

it("queries only due published quizzes with the actual libsql and Drizzle adapters", async () => {
  const client = createClient({ url: "file::memory:" });
  const now = new Date("2026-12-05T01:00:00.750Z");
  const cutoff = Math.floor(now.getTime() / 1000);
  const rows = [
    ["future", "published", cutoff + 1], ["due", "published", cutoff],
    ["past", "published", cutoff - 1], ["legacy", "published", null],
    ["draft", "draft", cutoff - 1], ["archived", "archived", null],
  ] as const;
  try {
    await client.execute("CREATE TABLE tests (slug TEXT NOT NULL, status TEXT NOT NULL, published_at INTEGER)");
    for (const row of rows) {
      await client.execute({ sql: "INSERT INTO tests VALUES (?, ?, ?)", args: [...row] });
    }
    const db = drizzle(client);
    const selected = await db.select({ slug: tests.slug }).from(tests).where(publicDbTestWhere(now)).orderBy(tests.slug).all();
    expect(selected.map(({ slug }) => slug)).toEqual(["due", "legacy", "past"]);
  } finally {
    client.close();
  }
});
