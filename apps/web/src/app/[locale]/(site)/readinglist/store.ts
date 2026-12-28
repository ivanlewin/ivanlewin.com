import "server-only";

import { neon } from "@neondatabase/serverless";

import { databaseUrl } from "@/config/server";

import type { Book } from "./books";

// The list is in Postgres (table books, `pnpm db:tables`): each book is one JSON document, keyed
// by its ISBN. The page is only for me and is not linked, so nothing checks who reads or writes.

/** The books in the order I added them. */
export async function getBooks(): Promise<Book[]> {
  const sql = neon(databaseUrl());
  const rows = await sql`SELECT document FROM books ORDER BY created_at, isbn`;
  return rows.map((row) => row.document as Book);
}
