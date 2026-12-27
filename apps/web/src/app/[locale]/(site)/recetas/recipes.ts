import "server-only";

import { neon } from "@neondatabase/serverless";
import { cache } from "react";

import { databaseUrl } from "@/config/server";

import type { Recipe } from "./types";

// Each recipe is one JSON document in Postgres. `pnpm db:seed` loads data/recipes.json.

export const getRecipes = cache(async (): Promise<Recipe[]> => {
  const sql = neon(databaseUrl());
  const rows = await sql`SELECT document FROM recipes ORDER BY sort_order, title`;
  return rows.map((row) => row.document as Recipe);
});

export const getRecipe = cache(async (id: string): Promise<Recipe | undefined> => {
  const sql = neon(databaseUrl());
  const rows = await sql`SELECT document FROM recipes WHERE id = ${id} LIMIT 1`;
  return rows[0]?.document as Recipe | undefined;
});
