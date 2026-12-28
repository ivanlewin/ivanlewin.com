import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ToolPage } from "@/components/tool-page";
import { isLocale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";

import { ReadingList } from "./reading-list";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/readinglist">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { readinglist } = await getMessages(locale);
  return { title: readinglist.title, description: readinglist.summary };
}

export default async function ReadingListPage({ params }: PageProps<"/[locale]/readinglist">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const messages = await getMessages(locale);

  return (
    <ToolPage
      breadcrumbs={[{ href: "/", label: messages.nav.home }]}
      title={messages.readinglist.title}
      description={<p>{messages.readinglist.description}</p>}
    >
      <ReadingList />
    </ToolPage>
  );
}
