import { neon } from "@neondatabase/serverless";

// Makes the table of the reading list. Run it with `pnpm db:tables`; it
// reads .env.local. It changes nothing in a table that is already there. (The recipes and the
// Spotify token make their tables in `pnpm db:seed` and `pnpm spotify:auth`.)
const databaseUrl = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
if (!databaseUrl) throw new Error("Set DATABASE_URL in .env.local.");
const sql = neon(databaseUrl);

await sql`CREATE TABLE IF NOT EXISTS books (
  isbn text PRIMARY KEY,
  document jsonb NOT NULL CHECK (jsonb_typeof(document) = 'object'),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
)`;
console.log("The table books is ready.");
