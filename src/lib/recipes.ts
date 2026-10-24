import "server-only";
import { neon } from "@neondatabase/serverless";
import { cache } from "react";
import type { Recipe } from "./types";
import { envs } from "@/config/envs";

function database() {
  return neon(envs.DATABASE_URL);
}

export const getRecipes = cache(async (): Promise<Recipe[]> => {
  const sql = database();
  const rows =
    await sql`SELECT document FROM recipes ORDER BY sort_order, title`;
  return rows.map((row) => row.document as Recipe);
});

export const getRecipe = cache(
  async (id: string): Promise<Recipe | undefined> => {
    const sql = database();
    const rows =
      await sql`SELECT document FROM recipes WHERE id = ${id} LIMIT 1`;
    return rows[0]?.document as Recipe | undefined;
  },
);
