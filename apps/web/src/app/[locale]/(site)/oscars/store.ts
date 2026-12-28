import "server-only";

import { neon } from "@neondatabase/serverless";

import { databaseUrl } from "@/config/server";

import { cleanPicks, type Picks } from "./picks";

// The ballots are in Postgres (`pnpm db:tables`): oscar_users has each person's name, oscar_bets
// has one row for each person, year and category, with the nominee they picked. A signed-in
// person's name (table `users`) opens their ballot. The key of a ballot is the name in lower case,
// so "Iván" and "iván" open the same one. `pnpm db:user` writes the names already clean.

/** The ceremony of nominees.ts. Bets of other years stay in the database. */
export const BALLOT = 2026;

/** The ballot of a name: the name as first saved, and the picks. A new name gets an empty one. */
export async function getBallot(name: string): Promise<{ name: string; picks: Picks }> {
  const key = name.toLowerCase();
  const sql = neon(databaseUrl());
  const rows = await sql`SELECT u.name, b.category, b.nominee FROM oscar_users u
    LEFT JOIN oscar_bets b ON b.user_key = u.key AND b.ballot = ${BALLOT}
    WHERE u.key = ${key}`;
  if (rows.length === 0) return { name, picks: {} };
  const picks = Object.fromEntries(
    rows.filter((row) => row.category !== null).map((row) => [row.category, row.nominee]),
  );
  return { name: rows[0]?.name as string, picks: cleanPicks(picks) };
}
