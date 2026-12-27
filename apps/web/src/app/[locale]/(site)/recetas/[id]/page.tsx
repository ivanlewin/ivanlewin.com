import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { isLocale } from "@/i18n/config";

import { getRecipe } from "../recipes";
import { RecipeView } from "./recipe-view";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/recetas/[id]">): Promise<Metadata> {
  const recipe = await getRecipe((await params).id);
  if (!recipe) return {};
  return { title: recipe.title, description: recipe.summary };
}

export default async function RecipePage({ params }: PageProps<"/[locale]/recetas/[id]">) {
  const { locale, id } = await params;
  if (!isLocale(locale)) notFound();
  const recipe = await getRecipe(id);
  if (!recipe) notFound();

  // Structured data, so search engines can show the recipe as a recipe.
  const structured = {
    "@context": "https://schema.org",
    "@type": "Recipe",
    name: recipe.title,
    description: recipe.summary,
    author: { "@type": "Person", name: recipe.author },
    recipeYield: `${recipe.servings} ${recipe.yieldUnit}`,
    recipeIngredient: recipe.ingredients.map((i) => `${i.quantity} ${i.unit} ${i.name}`),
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
          __html: JSON.stringify(structured).replaceAll("<", String.raw`<`),
        }}
      />
      <RecipeView key={recipe.id} recipe={recipe} />
    </>
  );
}
