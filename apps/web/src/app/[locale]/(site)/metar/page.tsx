import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ToolPage } from "@/components/tool-page";
import { isLocale } from "@/i18n/config";
import { formatRich } from "@/i18n/format";
import { getMessages } from "@/i18n/messages";
import { ExternalLink } from "@ivanlewin/ui/external-link";

import "./metar.css";
import { MetarBoard } from "./metar-board";
import { DEFAULT_IDS } from "./stations";
import { getWeather } from "./weather";

// Built with the default airports' reports and rebuilt in the background as they age, so the page
// opens at once with data. The board refreshes and searches in the browser.
// (Next reads this number before the code runs, so it cannot be FRESH_FOR from weather.ts.)
export const revalidate = 120;

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/metar">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { metar } = await getMessages(locale);
  return { title: metar.title, description: metar.summary };
}

export default async function MetarPage({ params }: PageProps<"/[locale]/metar">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const messages = await getMessages(locale);
  // Without the reports the page still works: the board then loads them in the browser.
  const initial = await getWeather(DEFAULT_IDS).catch(() => null);

  return (
    <ToolPage
      breadcrumbs={[{ href: "/", label: messages.nav.home }]}
      title={messages.metar.title}
      description={
        <p>
          {formatRich(messages.metar.description, {
            source: (
              <ExternalLink key="source" href="https://aviationweather.gov/data/metar/">
                aviationweather.gov
              </ExternalLink>
            ),
          })}
        </p>
      }
    >
      <MetarBoard initial={initial} />
    </ToolPage>
  );
}
