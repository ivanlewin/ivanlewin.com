import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { LinkCards } from "@/components/link-cards";
import { ToolPage } from "@/components/tool-page";
import { isLocale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/tools">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { tools } = await getMessages(locale);
  return { title: tools.title, description: tools.description };
}

export default async function ToolsPage({ params }: PageProps<"/[locale]/tools">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const messages = await getMessages(locale);
  const tools = (["otp", "metar", "speedometer"] as const).map((tool) => ({
    href: `/tools/${tool}`,
    title: messages[tool].title,
    summary: messages[tool].summary,
  }));

  return (
    <ToolPage title={messages.tools.title} description={<p>{messages.tools.description}</p>}>
      <LinkCards items={tools} />
    </ToolPage>
  );
}
