import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ToolPage } from "@/components/tool-page";
import { isLocale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";

import { Library } from "./library";
import { getRecipes } from "./recipes";

// The recipes live in a database that can change at any time, so each request reads them.
export const dynamic = "force-dynamic";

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
      <Library recipes={await getRecipes()} />
    </ToolPage>
  );
}
