import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ToolPage } from "@/components/tool-page";
import { isLocale, pageAlternates } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";

import { Speedometer } from "./speedometer";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/tools/speedometer">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { speedometer } = await getMessages(locale);
  return {
    title: speedometer.title,
    description: speedometer.summary,
    alternates: pageAlternates("/tools/speedometer", locale),
  };
}

export default async function SpeedometerPage({
  params,
}: PageProps<"/[locale]/tools/speedometer">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const messages = await getMessages(locale);
  const { speedometer } = messages;

  return (
    <ToolPage
      breadcrumbs={[{ href: "/tools", label: messages.tools.title }]}
      title={speedometer.title}
      description={<p>{speedometer.summary}</p>}
    >
      <Speedometer />
    </ToolPage>
  );
}
