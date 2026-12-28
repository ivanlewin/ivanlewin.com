import type { Locale } from "@/i18n/config";

import type { Ingredient, Recipe } from "./types";

// Unit names in each language. A unit not in the list stays as it is ("g", "ml").
const UNITS: Record<Locale, Record<string, string>> = {
  en: {},
  es: { tsp: "cdta.", tbsp: "cda.", cup: "taza", cups: "tazas" },
};

/** Takes the list from the translation when it has one entry per item, else keeps the English. */
function same<T>(english: T[], translated: T[] | undefined): T[] {
  return translated?.length === english.length ? translated : english;
}

/** The recipe in the page's language: its words from `translations`, and its unit names. */
export function localizeRecipe(recipe: Recipe, locale: Locale): Recipe {
  const { translations, ...base } = recipe;
  const text = locale === "en" ? undefined : translations?.[locale];
  const units = UNITS[locale];
  const unit = (name: string) => units[name] ?? name;
  const names = same(
    recipe.ingredients.map((ingredient) => ingredient.name),
    text?.ingredients,
  );
  const labels = same(
    recipe.steps.map((step) => step.label),
    text?.steps,
  );

  return {
    ...base,
    title: text?.title ?? recipe.title,
    summary: text?.summary ?? recipe.summary,
    tags: same(recipe.tags, text?.tags),
    yieldUnit: text?.yieldUnit ?? recipe.yieldUnit,
    yieldNote: text ? text.yieldNote : recipe.yieldNote,
    prep: same(recipe.prep, text?.prep),
    ingredients: recipe.ingredients.map((ingredient, index): Ingredient => ({
      ...ingredient,
      name: names[index] ?? ingredient.name,
      unit: unit(ingredient.unit),
      ...(ingredient.alternative && {
        alternative: { ...ingredient.alternative, unit: unit(ingredient.alternative.unit) },
      }),
    })),
    steps: recipe.steps.map((step, index) => ({ ...step, label: labels[index] ?? step.label })),
  };
}
