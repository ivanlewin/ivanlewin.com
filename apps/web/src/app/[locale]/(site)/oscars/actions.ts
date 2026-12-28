"use server";

import { neon } from "@neondatabase/serverless";

import { getUser } from "@/auth/session";
import { databaseUrl } from "@/config/server";

import { cleanName, nameKey } from "./names";
import { CATEGORIES } from "./nominees";
import { cleanPicks } from "./picks";
import { BALLOT } from "./store";

// The ballot's changes. Each one changes only the ballot of the signed-in person, and takes only
// known categories and nominees.

/** The signed-in person's ballot: their name, as in `users`, and its key. */
async function myBallot(): Promise<{ name: string; key: string }> {
  const user = await getUser();
  const name = cleanName(user?.name);
  if (!name) throw new Error("Not signed in.");
  return { name, key: nameKey(name) };
}

/** Saves one pick, or clears it when the nominee is null. The first pick saves the name too. */
export async function savePick(categoryId: unknown, nominee: unknown): Promise<void> {
  const { name, key } = await myBallot();
  const category = CATEGORIES.find((item) => item.id === categoryId);
  if (!category) throw new Error("Not a category.");
  const sql = neon(databaseUrl());
  if (nominee === null) {
    await sql`DELETE FROM oscar_bets
      WHERE user_key = ${key} AND ballot = ${BALLOT} AND category = ${category.id}`;
    return;
  }
  if (typeof nominee !== "string" || !category.nominees.includes(nominee)) {
    throw new Error("Not a nominee.");
  }
  await sql.transaction([
    sql`INSERT INTO oscar_users (key, name) VALUES (${key}, ${name}) ON CONFLICT (key) DO NOTHING`,
    sql`INSERT INTO oscar_bets (user_key, ballot, category, nominee)
      VALUES (${key}, ${BALLOT}, ${category.id}, ${nominee})
      ON CONFLICT (user_key, ballot, category)
      DO UPDATE SET nominee = EXCLUDED.nominee, updated_at = now()`,
  ]);
}

/** Clears all your picks on this year's ballot. */
export async function clearPicks(): Promise<void> {
  const { key } = await myBallot();
  const sql = neon(databaseUrl());
  await sql`DELETE FROM oscar_bets WHERE user_key = ${key} AND ballot = ${BALLOT}`;
}

/** Adds picks that your ballot does not have yet: picks from this browser's old localStorage. */
export async function addMissingPicks(value: unknown): Promise<void> {
  const { name, key } = await myBallot();
  const picks = Object.entries(cleanPicks(value));
  if (picks.length === 0) return;
  const sql = neon(databaseUrl());
  await sql.transaction([
    sql`INSERT INTO oscar_users (key, name) VALUES (${key}, ${name}) ON CONFLICT (key) DO NOTHING`,
    ...picks.map(
      ([category, nominee]) => sql`INSERT INTO oscar_bets (user_key, ballot, category, nominee)
        VALUES (${key}, ${BALLOT}, ${category}, ${nominee}) ON CONFLICT DO NOTHING`,
    ),
  ]);
}
