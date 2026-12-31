import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { LegalPage } from "@/components/legal-page";
import { isLocale, pageAlternates } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";

import { PrivacyEn } from "./article-en";
import { PrivacyEs } from "./article-es";

// What the site collects and why. The Google Auth Platform links to it, so the Google Health app can be "In production". The text is prose with links, so each language has its own file.

const ARTICLES = { en: PrivacyEn, es: PrivacyEs };

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/privacy">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { title, description } = (await getMessages(locale)).legal.privacy;
  return { title, description, alternates: pageAlternates("/privacy", locale) };
}

export default async function PrivacyPage({ params }: PageProps<"/[locale]/privacy">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { legal } = await getMessages(locale);
  const Article = ARTICLES[locale];
  return (
    <LegalPage title={legal.privacy.title} updated={legal.updated}>
      <Article />
    </LegalPage>
  );
}
