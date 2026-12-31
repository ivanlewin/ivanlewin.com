import { notFound } from "next/navigation";

import { CompanyLogo } from "@/components/company-logo";
import { Lately } from "@/components/lately";
import { LinkCards } from "@/components/link-cards";
import { SITE_PAGES, type SitePage } from "@/components/site-pages";
import { ToolPage } from "@/components/tool-page";
import { formatRich } from "@/i18n/format";
import { isLocale, pageAlternates } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { ExternalLink } from "@ivanlewin/ui/external-link";

/**
 * The page is built with my Spotify song in it, so the song's tile is there at first paint, and
 * rebuilt at most once a minute. The browser then asks for a newer song (spotify-song.tsx).
 */
export const revalidate = 60;

export async function generateMetadata({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { alternates: pageAlternates("/", locale) };
}

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const messages = await getMessages(locale);
  // One line on each page, for its card.
  const summary: Record<SitePage, string> = {
    about: messages.home.about,
    tools: messages.tools.summary,
    recipes: messages.recipes.summary,
  };

  return (
    <ToolPage
      title={messages.meta.title}
      description={
        <p>
          {formatRich(messages.home.role, {
            company: (
              <ExternalLink href="https://endless.app">
                <CompanyLogo company="endless" />
                {"⁠"}Endless
              </ExternalLink>
            ),
          })}
        </p>
      }
    >
      <LinkCards
        items={SITE_PAGES.map((page) => ({
          href: `/${page}`,
          title: messages.nav[page],
          summary: summary[page],
        }))}
      />
      <Lately locale={locale} messages={messages} />
    </ToolPage>
  );
}
