import { neon } from "@neondatabase/serverless";

// Makes the tables of the sign-in, the reading list and the Oscars ballots. Run it with `pnpm db:tables`; it
// reads .env.local. It changes nothing in a table that is already there. (The recipes and the
// Spotify token make their tables in `pnpm db:seed` and `pnpm spotify:auth`.)
const databaseUrl = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
if (!databaseUrl) throw new Error("Set DATABASE_URL in .env.local.");
const sql = neon(databaseUrl);

// The people who can sign in (the allow list). Add one with `pnpm db:user`. `name` also finds
// their Oscars ballot; `admin` can change the reading list.
await sql`CREATE TABLE IF NOT EXISTS users (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email text NOT NULL UNIQUE,
  name text NOT NULL,
  admin boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
)`;
// The links in the sign-in emails. The table has the SHA-256 hash of each link's token, never the
// token. A link works one time, for 15 minutes.
await sql`CREATE TABLE IF NOT EXISTS sign_in_tokens (
  token_hash text PRIMARY KEY,
  user_id integer NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  next text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz NOT NULL,
  used_at timestamptz
)`;
// One row for each signed-in browser. The cookie has `id.secret`; the table has the SHA-256 hash of
// the secret, never the secret.
await sql`CREATE TABLE IF NOT EXISTS sessions (
  id text PRIMARY KEY,
  secret_hash text NOT NULL,
  user_id integer NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz NOT NULL
)`;
await sql`CREATE TABLE IF NOT EXISTS books (
  isbn text PRIMARY KEY,
  document jsonb NOT NULL CHECK (jsonb_typeof(document) = 'object'),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
)`;
// The Oscars ballots. The key is a user's name in lowercase (users.name): a signed-in person opens
// and changes only their own ballot.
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
console.log(
  "The tables users, sign_in_tokens, sessions, books, oscar_users and oscar_bets are ready.",
);
