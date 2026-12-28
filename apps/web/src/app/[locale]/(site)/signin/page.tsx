import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

import { getUser, safeNext } from "@/auth/session";
import { ToolPage } from "@/components/tool-page";
import { isLocale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";

import { EmailForm } from "./email-form";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/signin">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { auth } = await getMessages(locale);
  return { title: auth.title, robots: { index: false } };
}

/** /signin?next=/oscars asks for an email address and sends a sign-in link to it. */
export default async function SignInPage({ params, searchParams }: PageProps<"/[locale]/signin">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const next = safeNext((await searchParams).next);
  const [messages, user] = await Promise.all([getMessages(locale), getUser()]);
  if (user) redirect(next);

  return (
    <ToolPage title={messages.auth.title} description={<p>{messages.auth.description}</p>}>
      <EmailForm next={next} />
    </ToolPage>
  );
}
