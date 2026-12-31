import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ToolPage } from "@/components/tool-page";
import { isLocale, pageAlternates } from "@/i18n/config";
import { formatRich } from "@/i18n/format";
import { getMessages } from "@/i18n/messages";

import "./metar.css";
import { MetarBoard } from "./metar-board";
import { SourceLink } from "./source-link";
import { DEFAULT_IDS } from "./stations";
import { getWeather } from "./weather";

// Built with the default airports' reports and rebuilt in the background as they age, so the page
// opens at once with data. The board refreshes and searches in the browser.
// (Next reads this number before the code runs, so it cannot be FRESH_FOR from weather.ts.)
export const revalidate = 120;

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/tools/metar">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { metar } = await getMessages(locale);
  return {
    title: metar.title,
    description: metar.summary,
    alternates: pageAlternates("/tools/metar", locale),
  };
}

export default async function MetarPage({ params }: PageProps<"/[locale]/tools/metar">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const messages = await getMessages(locale);
  // Without the reports the page still works: the board then loads them in the browser.
  const initial = await getWeather(DEFAULT_IDS).catch(() => null);

  return (
    <ToolPage
      breadcrumbs={[{ href: "/tools", label: messages.tools.title }]}
      title={messages.metar.title}
      description={
        <p>
          {formatRich(messages.metar.description, {
            source: <SourceLink key="source" />,
          })}
        </p>
      }
    >
      <MetarBoard initial={initial} />
    </ToolPage>
  );
}
