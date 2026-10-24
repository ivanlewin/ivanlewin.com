import type { Ingredient, Recipe } from "./types.ts";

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
  const fraction = fractions.find(
    ([value]) => Math.abs(quantity - whole - value) < 0.012,
  );
  return fraction
    ? `${whole || ""}${fraction[1]}`
    : String(Math.round(quantity * 100) / 100);
}

export function ingredientAmount(
  ingredient: Ingredient,
  scale: number,
  units: "metric" | "cups",
) {
  const measurement =
    units === "cups" && ingredient.alternative
      ? ingredient.alternative
      : ingredient;
  return `${formatQuantity(measurement.quantity * scale)}${measurement.unit ? ` ${measurement.unit}` : ""}`;
}

export function recipeText(
  recipe: Recipe,
  scale: number,
  units: "metric" | "cups",
) {
  return `${recipe.title}\n${formatQuantity(recipe.servings * scale)} ${recipe.yieldUnit}\n\nPREP\n${recipe.prep.join("\n")}\n\nINGREDIENTS\n${recipe.ingredients.map((i) => `${ingredientAmount(i, scale, units)} ${i.name}`).join("\n")}\n\nMETHOD\n${recipe.steps.map((step, i) => `${i + 1}. ${step.label}`).join("\n")}\n\nSource: ${recipe.source}`;
}

/** Every ingredient has exactly one cell in every process column. */
export function validateRecipeTable(recipe: Recipe) {
  if (!recipe.ingredients.length || !recipe.steps.length)
    throw new Error("A recipe needs ingredients and steps");
  const columns = Math.max(...recipe.steps.map((s) => s.column)) + 1;
  for (let column = 0; column < columns; column++) {
    const covered = new Set<number>();
    for (const step of recipe.steps.filter((s) => s.column === column)) {
      if (
        step.start < 0 ||
        step.end >= recipe.ingredients.length ||
        step.end < step.start
      )
        throw new Error("Invalid ingredient range");
      for (let row = step.start; row <= step.end; row++) {
        if (covered.has(row))
          throw new Error("Overlapping steps in the same column");
        covered.add(row);
      }
    }
  }
}
