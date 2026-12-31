import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { getUser } from "@/auth/session";
import { ToolPage } from "@/components/tool-page";
import { isLocale, pageAlternates } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";

import { getBallot } from "../store";
import { Comparison } from "./comparison";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/oscars/compare">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { oscars } = await getMessages(locale);
  return {
    title: oscars.compare.title,
    description: oscars.shareHint,
    alternates: pageAlternates("/oscars/compare", locale),
  };
}

export default async function ComparePage({ params }: PageProps<"/[locale]/oscars/compare">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const [messages, user] = await Promise.all([getMessages(locale), getUser()]);
  const ballot = user ? await getBallot(user.name) : null;

  return (
    <ToolPage
      breadcrumbs={[{ href: "/oscars", label: messages.oscars.title }]}
      title={messages.oscars.compare.title}
    >
      {/* The friend's picks are in the link's query; yours come from your sign-in. */}
      <Suspense>
        <Comparison myPicks={ballot?.picks ?? null} />
      </Suspense>
    </ToolPage>
  );
}
