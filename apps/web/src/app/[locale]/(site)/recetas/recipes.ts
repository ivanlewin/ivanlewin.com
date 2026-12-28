import "server-only";

import { neon } from "@neondatabase/serverless";
import { cache } from "react";

import { databaseUrl } from "@/config/server";
import type { Locale } from "@/i18n/config";

import { localizeRecipe } from "./localize";
import type { Recipe } from "./types";

// Each recipe is one JSON document in Postgres. `pnpm db:seed` loads data/recipes.json. The
// documents are in English with their translations; these return them in the page's language.

const allRecipes = cache(async (): Promise<Recipe[]> => {
  const sql = neon(databaseUrl());
  const rows = await sql`SELECT document FROM recipes ORDER BY sort_order, title`;
  return rows.map((row) => row.document as Recipe);
});

const oneRecipe = cache(async (id: string): Promise<Recipe | undefined> => {
  const sql = neon(databaseUrl());
  const rows = await sql`SELECT document FROM recipes WHERE id = ${id} LIMIT 1`;
  return rows[0]?.document as Recipe | undefined;
});

export async function getRecipeIds(): Promise<string[]> {
  return (await allRecipes()).map((recipe) => recipe.id);
}

export async function getRecipes(locale: Locale): Promise<Recipe[]> {
  return (await allRecipes()).map((recipe) => localizeRecipe(recipe, locale));
}

export async function getRecipe(id: string, locale: Locale): Promise<Recipe | undefined> {
  const recipe = await oneRecipe(id);
  return recipe && localizeRecipe(recipe, locale);
}
