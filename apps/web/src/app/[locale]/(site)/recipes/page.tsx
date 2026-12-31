import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ToolPage } from "@/components/tool-page";
import { isLocale, pageAlternates } from "@/i18n/config";
import { format, formatRich } from "@/i18n/format";
import { getMessages } from "@/i18n/messages";
import { ExternalLink } from "@ivanlewin/ui/external-link";

import { Library } from "./library";
import { getRecipes } from "./recipes";

// The recipes change only when `pnpm db:seed` runs. The page is built ahead and rebuilt in the
// background at most once an hour, so it loads at once and the home page can prefetch it.
export const revalidate = 3600;

/** Michael Chu invented the recipe table for his site, Cooking for Engineers (2004). */
const CHU_SITE = { name: "Cooking for Engineers", href: "https://www.cookingforengineers.com/" };

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/recipes">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { recipes } = await getMessages(locale);
  return {
    title: recipes.title,
    description: format(recipes.description, { site: CHU_SITE.name }),
    alternates: pageAlternates("/recipes", locale),
  };
}

export default async function RecipesPage({ params }: PageProps<"/[locale]/recipes">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const messages = await getMessages(locale);

  return (
    <ToolPage
      title={messages.recipes.title}
      description={
        <p>
          {formatRich(messages.recipes.description, {
            site: <ExternalLink href={CHU_SITE.href}>{CHU_SITE.name}</ExternalLink>,
          })}
        </p>
      }
    >
      <Library recipes={await getRecipes(locale)} />
    </ToolPage>
  );
}
