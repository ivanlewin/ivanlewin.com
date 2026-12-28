import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";

import { ToolPage } from "@/components/tool-page";
import { isLocale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";

import { ReadingList } from "./reading-list";
import { getBooks } from "./store";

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
  // The list changes with each save, so the page renders on each request.
  await connection();
  const [messages, books] = await Promise.all([getMessages(locale), getBooks()]);

  return (
    <ToolPage
      title={messages.readinglist.title}
      description={<p>{messages.readinglist.description}</p>}
    >
      <ReadingList initial={books} />
    </ToolPage>
  );
}
