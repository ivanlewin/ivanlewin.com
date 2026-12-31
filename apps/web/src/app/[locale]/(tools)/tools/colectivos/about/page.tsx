import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ToolPage } from "@/components/tool-page";
import { isLocale, pageAlternates } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";

import "../colectivos.css";
import { ArticleEn } from "./article-en";
import { ArticleEs } from "./article-es";

// How to read the bus map, where its data comes from and how far to trust it. The article is
// long prose with links and tables, so each language has its own file.

const ARTICLES = { en: ArticleEn, es: ArticleEs };

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/tools/colectivos/about">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { about } = (await getMessages(locale)).colectivos;
  return {
    title: about.metaTitle,
    description: about.description,
    alternates: pageAlternates("/tools/colectivos/about", locale),
  };
}

export default async function AboutPage({ params }: PageProps<"/[locale]/tools/colectivos/about">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const messages = await getMessages(locale);
  const { about } = messages.colectivos;
  const Article = ARTICLES[locale];

  return (
    <main className="colectivos flex flex-1 flex-col">
      <ToolPage
        breadcrumbs={[
          { href: "/tools", label: messages.tools.title },
          { href: "/tools/colectivos", label: messages.colectivos.title },
        ]}
        title={about.title}
        description={<p>{about.description}</p>}
      >
        <article className="flex flex-col gap-4 text-pretty [&_h2]:mt-6 [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:mt-2 [&_h3]:font-medium [&_li]:ms-5 [&_li]:list-disc [&_li]:ps-1 [&_li+li]:mt-2 [&_strong]:font-medium [&_table]:w-full [&_table]:text-sm [&_td]:border-t [&_td]:border-border [&_td]:py-2 [&_td]:pe-4 [&_th]:py-2 [&_th]:pe-4 [&_th:not(.text-right)]:text-left [&_th]:font-medium [&_th]:text-muted-foreground [&_code]:font-mono [&_code]:text-[0.9em]">
          <Article />
        </article>
      </ToolPage>
    </main>
  );
}
