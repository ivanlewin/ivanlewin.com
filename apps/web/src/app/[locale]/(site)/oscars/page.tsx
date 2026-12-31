import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getUser } from "@/auth/session";
import { SignInPrompt } from "@/components/account";
import { ToolPage } from "@/components/tool-page";
import { isLocale, pageAlternates } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";

import { Ballot } from "./ballot";
import { OscarsDescription } from "./description";
import { getBallot } from "./store";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/oscars">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { oscars } = await getMessages(locale);
  return {
    title: oscars.title,
    description: oscars.summary,
    alternates: pageAlternates("/oscars", locale),
  };
}

/** The signed-in person's ballot. Without a sign-in, a link to the sign-in page. */
export default async function OscarsPage({ params }: PageProps<"/[locale]/oscars">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const [messages, user] = await Promise.all([getMessages(locale), getUser()]);
  const ballot = user ? await getBallot(user.name) : null;
  const { oscars } = messages;

  return (
    <ToolPage
      title={oscars.title}
      description={<OscarsDescription text={oscars} user={user} locale={locale} />}
    >
      {ballot ? (
        <Ballot name={ballot.name} initial={ballot.picks} />
      ) : (
        <SignInPrompt locale={locale} path="/oscars" message={oscars.signIn} />
      )}
    </ToolPage>
  );
}
