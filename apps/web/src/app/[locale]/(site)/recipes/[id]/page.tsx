import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { isLocale, pageAlternates } from "@/i18n/config";

import { getRecipe, getRecipeIds } from "../recipes";
import { RecipeView } from "./recipe-view";

// Built ahead, one page per recipe, and rebuilt at most once an hour (as the library is). A recipe
// added after the build is rendered on its first visit.
export const revalidate = 3600;

export async function generateStaticParams() {
  return (await getRecipeIds()).map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/recipes/[id]">): Promise<Metadata> {
  const { locale, id } = await params;
  if (!isLocale(locale)) return {};
  const recipe = await getRecipe(id, locale);
  if (!recipe) return {};
  return {
    title: recipe.title,
    description: recipe.summary,
    alternates: pageAlternates(`/recipes/${id}`, locale),
  };
}

export default async function RecipePage({ params }: PageProps<"/[locale]/recipes/[id]">) {
  const { locale, id } = await params;
  if (!isLocale(locale)) notFound();
  const recipe = await getRecipe(id, locale);
  if (!recipe) notFound();

  // Structured data, so search engines can show the recipe as a recipe.
  const structured = {
    "@context": "https://schema.org",
    "@type": "Recipe",
    name: recipe.title,
    inLanguage: locale,
    description: recipe.summary,
    author: { "@type": "Person", name: recipe.author },
    recipeYield: `${recipe.servings} ${recipe.yieldUnit}`,
    recipeIngredient: recipe.ingredients.map((i) =>
      [i.quantity, i.unit, i.name].filter((part) => part !== "").join(" "),
    ),
    recipeInstructions: [...recipe.prep, ...recipe.steps.map((step) => step.label)].map((text) => ({
      "@type": "HowToStep",
      text,
    })),
    isBasedOn: recipe.source,
  };

  return (
    <>
      <script
        type="application/ld+json"
        // oxlint-disable-next-line react/no-danger -- JSON we build, with "<" escaped
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structured).replaceAll("<", String.raw`\u003c`),
        }}
      />
      <RecipeView key={recipe.id} recipe={recipe} />
    </>
  );
}
