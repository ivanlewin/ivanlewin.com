"use server";

import { neon } from "@neondatabase/serverless";

import { databaseUrl } from "@/config/server";

import { cleanName, nameKey } from "./names";
import { CATEGORIES } from "./nominees";
import { cleanPicks } from "./picks";
import { BALLOT, getBallot, type Ballot } from "./store";

// The ballot's reads and changes. There is no sign-in (the user's choice, for now), so anyone can
// call these with a POST; each one takes only a clean name and known categories and nominees.

function checkedName(value: unknown): string {
  const name = cleanName(value);
  if (!name) throw new Error("Not a name.");
  return name;
}

/** The ballot of a name, for the compare page. */
export async function openBallot(name: unknown): Promise<Ballot> {
  const ballot = await getBallot(name);
  if (!ballot) throw new Error("Not a name.");
  return ballot;
}

/** Saves one pick, or clears it when the nominee is null. The first pick saves the name too. */
export async function savePick(
  name: unknown,
  categoryId: unknown,
  nominee: unknown,
): Promise<void> {
  const clean = checkedName(name);
  const key = nameKey(clean);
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
    sql`INSERT INTO oscar_users (key, name) VALUES (${key}, ${clean}) ON CONFLICT (key) DO NOTHING`,
    sql`INSERT INTO oscar_bets (user_key, ballot, category, nominee)
      VALUES (${key}, ${BALLOT}, ${category.id}, ${nominee})
      ON CONFLICT (user_key, ballot, category)
      DO UPDATE SET nominee = EXCLUDED.nominee, updated_at = now()`,
  ]);
}

/** Clears all the picks of a name on this year's ballot. */
export async function clearPicks(name: unknown): Promise<void> {
  const key = nameKey(checkedName(name));
  const sql = neon(databaseUrl());
  await sql`DELETE FROM oscar_bets WHERE user_key = ${key} AND ballot = ${BALLOT}`;
}

/** Adds picks that the ballot does not have yet: picks from this browser's old localStorage. */
export async function addMissingPicks(name: unknown, value: unknown): Promise<void> {
  const clean = checkedName(name);
  const key = nameKey(clean);
  const picks = Object.entries(cleanPicks(value));
  if (picks.length === 0) return;
  const sql = neon(databaseUrl());
  await sql.transaction([
    sql`INSERT INTO oscar_users (key, name) VALUES (${key}, ${clean}) ON CONFLICT (key) DO NOTHING`,
    ...picks.map(
      ([category, nominee]) => sql`INSERT INTO oscar_bets (user_key, ballot, category, nominee)
        VALUES (${key}, ${BALLOT}, ${category}, ${nominee}) ON CONFLICT DO NOTHING`,
    ),
  ]);
}
