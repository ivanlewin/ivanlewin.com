import { neon } from "@neondatabase/serverless";

// Makes the tables of the reading list and the Oscars ballots. Run it with `pnpm db:tables`; it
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
// The Oscars ballots have no sign-in (the user's choice, for now): a name opens its ballot. The key
// is the name in lowercase; `name` is as the person first typed it.
await sql`CREATE TABLE IF NOT EXISTS oscar_users (
  key text PRIMARY KEY,
  name text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
)`;
// One row for each person, ceremony year and category: the nominee they think will win.
await sql`CREATE TABLE IF NOT EXISTS oscar_bets (
  user_key text NOT NULL REFERENCES oscar_users (key) ON DELETE CASCADE,
  ballot integer NOT NULL,
  category text NOT NULL,
  nominee text NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_key, ballot, category)
)`;
console.log("The tables books, oscar_users and oscar_bets are ready.");
