import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { LinkCards } from "@/components/link-cards";
import { ToolPage } from "@/components/tool-page";
import { isLocale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/experiments">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { experiments } = await getMessages(locale);
  return { title: experiments.title, description: experiments.description };
}

export default async function ExperimentsPage({ params }: PageProps<"/[locale]/experiments">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const messages = await getMessages(locale);
  const { experiments } = messages;

  return (
    <ToolPage
      breadcrumbs={[{ href: "/", label: messages.nav.home }]}
      title={experiments.title}
      description={<p>{experiments.description}</p>}
    >
      <LinkCards
        items={[
          {
            href: "/experiments/speedometer",
            title: experiments.speedometer.title,
            summary: experiments.speedometer.summary,
          },
        ]}
      />
    </ToolPage>
  );
}
