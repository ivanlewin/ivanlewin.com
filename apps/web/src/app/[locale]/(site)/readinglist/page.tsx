import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getUser } from "@/auth/session";
import { SignedInAs, SignInPrompt } from "@/components/account";
import { ToolPage } from "@/components/tool-page";
import { isLocale, pageAlternates } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";

import { ReadingList } from "./reading-list";
import { getBooks } from "./store";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/readinglist">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { readinglist } = await getMessages(locale);
  return {
    title: readinglist.title,
    description: readinglist.summary,
    alternates: pageAlternates("/readinglist", locale),
  };
}

export default async function ReadingListPage({ params }: PageProps<"/[locale]/readinglist">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  // The cookie makes the page render on each request, so it shows each save.
  const [messages, user] = await Promise.all([getMessages(locale), getUser()]);
  // The list is mine: a signed-in friend gets "not found".
  if (user && !user.admin) notFound();
  const books = user ? await getBooks() : [];

  return (
    <ToolPage
      title={messages.readinglist.title}
      description={
        <>
          <p>{messages.readinglist.description}</p>
          {user ? <SignedInAs user={user} locale={locale} path="/readinglist" /> : null}
        </>
      }
    >
      {user ? (
        <ReadingList initial={books} />
      ) : (
        <SignInPrompt locale={locale} path="/readinglist" message={messages.readinglist.signIn} />
      )}
    </ToolPage>
  );
}
