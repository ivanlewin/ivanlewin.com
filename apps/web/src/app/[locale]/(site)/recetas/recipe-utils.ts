import type { Messages } from "@/i18n/messages/en";

import type { Ingredient, Recipe } from "./types";

export type Units = "metric" | "cups";

export function formatQuantity(quantity: number): string {
  const whole = Math.floor(quantity);
  const fractions: [number, string][] = [
    [0.125, "⅛"],
    [0.25, "¼"],
    [1 / 3, "⅓"],
    [0.5, "½"],
    [2 / 3, "⅔"],
    [0.75, "¾"],
  ];
  if (Number.isInteger(quantity)) return String(quantity);
  const fraction = fractions.find(([value]) => Math.abs(quantity - whole - value) < 0.012);
  return fraction ? `${whole || ""}${fraction[1]}` : String(Math.round(quantity * 100) / 100);
}

export function ingredientAmount(ingredient: Ingredient, scale: number, units: Units) {
  const measurement =
    units === "cups" && ingredient.alternative ? ingredient.alternative : ingredient;
  return `${formatQuantity(measurement.quantity * scale)}${measurement.unit ? ` ${measurement.unit}` : ""}`;
}

/** The recipe as plain text, with its headings in the page's language. */
export function recipeText(
  recipe: Recipe,
  scale: number,
  units: Units,
  labels: Pick<Messages["recetas"], "prep" | "ingredients" | "method" | "sourceLabel">,
) {
  return [
    `${recipe.title}\n${formatQuantity(recipe.servings * scale)} ${recipe.yieldUnit}`,
    `${labels.prep.toUpperCase()}\n${recipe.prep.join("\n")}`,
    `${labels.ingredients.toUpperCase()}\n${recipe.ingredients.map((i) => `${ingredientAmount(i, scale, units)} ${i.name}`).join("\n")}`,
    `${labels.method.toUpperCase()}\n${recipe.steps.map((step, i) => `${i + 1}. ${step.label}`).join("\n")}`,
    `${labels.sourceLabel}: ${recipe.source}`,
  ].join("\n\n");
}
