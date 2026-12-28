import "server-only";

import { neon } from "@neondatabase/serverless";

import { databaseUrl } from "@/config/server";

import { cleanName, nameKey } from "./names";
import { cleanPicks, type Picks } from "./picks";

// The ballots are in Postgres (`pnpm db:tables`): oscar_users has each person's name, oscar_bets
// has one row for each person, year and category, with the nominee they picked. The pages have no
// sign-in (the user's choice): a name opens its ballot.

/** The ceremony of nominees.ts. Bets of other years stay in the database. */
export const BALLOT = 2026;

export type Ballot = {
  /** As the person first typed it. */
  name: string;
  /** What finds the ballot (names.ts). */
  key: string;
  picks: Picks;
};

/**
 * The ballot of a name, as typed in a form or a URL. A name without a ballot gets an empty one.
 * Null when the name is not valid (names.ts).
 */
export async function getBallot(typed: unknown): Promise<Ballot | null> {
  const name = cleanName(typed);
  if (!name) return null;
  const key = nameKey(name);
  const sql = neon(databaseUrl());
  const rows = await sql`SELECT u.name, b.category, b.nominee FROM oscar_users u
    LEFT JOIN oscar_bets b ON b.user_key = u.key AND b.ballot = ${BALLOT}
    WHERE u.key = ${key}`;
  if (rows.length === 0) return { name, key, picks: {} };
  const picks = Object.fromEntries(
    rows.filter((row) => row.category !== null).map((row) => [row.category, row.nominee]),
  );
  return { name: rows[0]?.name as string, key, picks: cleanPicks(picks) };
}
