"use server";

import { neon } from "@neondatabase/serverless";

import { databaseUrl } from "@/config/server";

import { isBook, type Book } from "./books";

// The list's changes. Anyone can call these with a POST, as the page has no sign-in (the user's
// choice: the page is only for them and is not linked), so each one checks the shape and size.

/** Longer than any real book; it stops a request from filling the database. */
const MAX_BOOK_JSON = 4000;
const MAX_BOOKS_AT_ONCE = 500;

function checked(value: unknown): Book {
  if (!isBook(value) || JSON.stringify(value).length > MAX_BOOK_JSON) {
    throw new Error("Not a book.");
  }
  return value;
}

/** Adds the books whose ISBN is not in the list yet. */
export async function addBooks(values: unknown[]): Promise<void> {
  if (!Array.isArray(values) || values.length > MAX_BOOKS_AT_ONCE) throw new Error("Bad list.");
  const books = values.map((value) => checked(value));
  const sql = neon(databaseUrl());
  await sql.transaction(
    books.map(
      (book) => sql`INSERT INTO books (isbn, document)
        VALUES (${book.isbn}, ${JSON.stringify(book)}::jsonb) ON CONFLICT (isbn) DO NOTHING`,
    ),
  );
}

/** Saves an edited book. Its ISBN can change. */
export async function replaceBook(isbn: string, value: unknown): Promise<void> {
  const book = checked(value);
  const sql = neon(databaseUrl());
  await sql`UPDATE books SET isbn = ${book.isbn}, document = ${JSON.stringify(book)}::jsonb,
    updated_at = now() WHERE isbn = ${String(isbn)}`;
}

export async function removeBook(isbn: string): Promise<void> {
  const sql = neon(databaseUrl());
  await sql`DELETE FROM books WHERE isbn = ${String(isbn)}`;
}
