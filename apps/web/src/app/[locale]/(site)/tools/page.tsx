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
  const tools = [
    {
      href: "/tools/google-auth-qr-gen",
      title: messages.otp.title,
      summary: messages.otp.summary,
    },
    {
      href: "/tools/speedometer",
      title: messages.speedometer.title,
      summary: messages.speedometer.summary,
    },
  ];

  return (
    <ToolPage
      breadcrumbs={[{ href: "/", label: messages.nav.home }]}
      title={messages.tools.title}
      description={<p>{messages.tools.description}</p>}
    >
      <LinkCards items={tools} />
    </ToolPage>
  );
}
