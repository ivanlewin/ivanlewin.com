import { neon } from "@neondatabase/serverless";
import { readFile } from "node:fs/promises";

// Loads data/recipes.json into Postgres. Run it with `pnpm db:seed`; it reads .env.local.
const databaseUrl = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
if (!databaseUrl) throw new Error("Set DATABASE_URL in .env.local.");
const sql = neon(databaseUrl);
const recipes = JSON.parse(
  await readFile(new URL("../data/recipes.json", import.meta.url), "utf8"),
);
await sql`CREATE TABLE IF NOT EXISTS recipes (
  id text PRIMARY KEY,
  title text NOT NULL,
  category text NOT NULL,
  document jsonb NOT NULL CHECK (jsonb_typeof(document) = 'object'),
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
)`;
await sql.transaction(
  recipes.map(
    (recipe, order) => sql`
  INSERT INTO recipes (id, title, category, document, sort_order)
  VALUES (${recipe.id}, ${recipe.title}, ${recipe.category}, ${JSON.stringify(recipe)}::jsonb, ${order})
  ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, category = EXCLUDED.category,
    document = EXCLUDED.document, sort_order = EXCLUDED.sort_order, updated_at = now()
`,
  ),
);
console.log(`Seeded ${recipes.length} recipes into Postgres.`);
