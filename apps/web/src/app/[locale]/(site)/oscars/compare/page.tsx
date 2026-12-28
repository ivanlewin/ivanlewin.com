import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { ToolPage } from "@/components/tool-page";
import { isLocale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";

import { Comparison } from "./comparison";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/oscars/compare">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { oscars } = await getMessages(locale);
  return { title: oscars.compare.title, description: oscars.shareHint };
}

export default async function ComparePage({ params }: PageProps<"/[locale]/oscars/compare">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const messages = await getMessages(locale);

  return (
    <ToolPage
      breadcrumbs={[
        { href: "/", label: messages.nav.home },
        { href: "/oscars", label: messages.oscars.title },
      ]}
      title={messages.oscars.compare.title}
    >
      {/* The friend's picks are in the link's query, which only the browser reads. */}
      <Suspense>
        <Comparison />
      </Suspense>
    </ToolPage>
  );
}
