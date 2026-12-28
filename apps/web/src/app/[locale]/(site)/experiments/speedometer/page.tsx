import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ToolPage } from "@/components/tool-page";
import { isLocale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";

import { Speedometer } from "./speedometer";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/experiments/speedometer">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { experiments } = await getMessages(locale);
  return { title: experiments.speedometer.title, description: experiments.speedometer.summary };
}

export default async function SpeedometerPage({
  params,
}: PageProps<"/[locale]/experiments/speedometer">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const messages = await getMessages(locale);
  const { experiments } = messages;

  return (
    <ToolPage
      breadcrumbs={[
        { href: "/", label: messages.nav.home },
        { href: "/experiments", label: experiments.title },
      ]}
      title={experiments.speedometer.title}
      description={<p>{experiments.speedometer.summary}</p>}
    >
      <Speedometer />
    </ToolPage>
  );
}
