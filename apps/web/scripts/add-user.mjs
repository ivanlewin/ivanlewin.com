import { neon } from "@neondatabase/serverless";

// Adds a person to the allow list of the sign-in, or changes their name or admin flag.
//   pnpm db:user friend@example.com "Their Name"
//   pnpm db:user me@example.com "Iván" --admin
// The name is what their Oscars ballot shows; a ballot with the same name (any case) becomes theirs.
const args = process.argv.slice(2);
const admin = args.includes("--admin");
const [email, name] = args.filter((arg) => arg !== "--admin");
const cleanEmail = email?.trim().toLowerCase();
const cleanName = name?.normalize("NFC").trim().replaceAll(/\s+/gu, " ");
if (!cleanEmail?.includes("@") || !cleanName || cleanName.length > 40) {
  console.error('Usage: pnpm db:user <email> "<name, 1 to 40 characters>" [--admin]');
  process.exit(1);
}

const databaseUrl = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
if (!databaseUrl) throw new Error("Set DATABASE_URL in .env.local.");
const sql = neon(databaseUrl);
const [user] = await sql`INSERT INTO users (email, name, admin)
  VALUES (${cleanEmail}, ${cleanName}, ${admin})
  ON CONFLICT (email) DO UPDATE SET name = EXCLUDED.name, admin = EXCLUDED.admin
  RETURNING id, email, name, admin`;
console.log(user);
