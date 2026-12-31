import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ToolPage } from "@/components/tool-page";
import { isLocale, pageAlternates } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";

import { Tracker } from "./tracker";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/tools/envios">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { envios } = await getMessages(locale);
  return {
    title: envios.title,
    description: envios.summary,
    alternates: pageAlternates("/tools/envios", locale),
  };
}

export default async function EnviosPage({ params }: PageProps<"/[locale]/tools/envios">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const messages = await getMessages(locale);

  return (
    <ToolPage
      breadcrumbs={[{ href: "/tools", label: messages.tools.title }]}
      title={messages.envios.title}
      description={<p>{messages.envios.description}</p>}
    >
      <Tracker />
    </ToolPage>
  );
}
