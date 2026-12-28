import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ToolPage } from "@/components/tool-page";
import { isLocale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";

import { Library } from "./library";
import { getRecipes } from "./recipes";

// The recipes change only when `pnpm db:seed` runs. The page is built ahead and rebuilt in the
// background at most once an hour, so it loads at once and the home page can prefetch it.
export const revalidate = 3600;

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/recetas">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { recetas } = await getMessages(locale);
  return { title: recetas.title, description: recetas.description };
}

export default async function RecetasPage({ params }: PageProps<"/[locale]/recetas">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const messages = await getMessages(locale);

  return (
    <ToolPage
      breadcrumbs={[{ href: "/", label: messages.nav.home }]}
      title={messages.recetas.title}
      description={<p>{messages.recetas.description}</p>}
    >
      <Library recipes={await getRecipes(locale)} />
    </ToolPage>
  );
}
