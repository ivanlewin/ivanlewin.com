import { notFound } from "next/navigation";
import { getRecipe } from "@/lib/recipes";
import { RecipeView } from "@/components/recipe-view";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const recipe = await getRecipe((await params).id);
  return {
    title: recipe?.title || "Recipe not found",
    description: recipe?.summary,
  };
}

export default async function RecipePage({ params }: Props) {
  const recipe = await getRecipe((await params).id);
  if (!recipe) notFound();
  const structured = {
    "@context": "https://schema.org",
    "@type": "Recipe",
    name: recipe.title,
    description: recipe.summary,
    author: { "@type": "Person", name: recipe.author },
    recipeYield: `${recipe.servings} ${recipe.yieldUnit}`,
    recipeIngredient: recipe.ingredients.map(
      (i) => `${i.quantity} ${i.unit} ${i.name}`,
    ),
    recipeInstructions: [
      ...recipe.prep,
      ...recipe.steps.map((s) => s.label),
    ].map((text) => ({ "@type": "HowToStep", text })),
    isBasedOn: recipe.source,
  };
  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structured).replace(/</g, "\\u003c"),
        }}
      />
      <RecipeView key={recipe.id} recipe={recipe} />
    </main>
  );
}
