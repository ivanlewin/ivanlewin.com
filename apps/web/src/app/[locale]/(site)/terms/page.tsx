import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { LegalPage } from "@/components/legal-page";
import { isLocale, pageAlternates } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";

import { TermsEn } from "./article-en";
import { TermsEs } from "./article-es";

// The terms of use of the site. The Google Auth Platform links to it, as to /privacy. The text is prose with links, so each language has its own file.

const ARTICLES = { en: TermsEn, es: TermsEs };

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/terms">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { title, description } = (await getMessages(locale)).legal.terms;
  return { title, description, alternates: pageAlternates("/terms", locale) };
}

export default async function TermsPage({ params }: PageProps<"/[locale]/terms">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { legal } = await getMessages(locale);
  const Article = ARTICLES[locale];
  return (
    <LegalPage title={legal.terms.title} updated={legal.updated}>
      <Article />
    </LegalPage>
  );
}
