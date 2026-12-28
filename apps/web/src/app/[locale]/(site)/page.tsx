import { notFound } from "next/navigation";

import { CompanyLogo } from "@/components/company-logo";
import { LinkCards } from "@/components/link-cards";
import { SITE_PAGES, type SitePage } from "@/components/site-pages";
import { SpotifySong } from "@/components/spotify-song";
import { ToolPage } from "@/components/tool-page";
import { formatRich } from "@/i18n/format";
import { isLocale } from "@/i18n/config";
import { getMessages, type Messages } from "@/i18n/messages";
import { ExternalLink } from "@ivanlewin/ui/external-link";

/**
 * The page is built with my Spotify song in it, so the song's tile is there at first paint, and
 * rebuilt at most once a minute. The browser then asks for a newer song (spotify-song.tsx).
 */
export const revalidate = 60;

/** One line on each page, for its card. */
function summaries(messages: Messages): Record<SitePage, string> {
  return {
    resume: messages.home.resume,
    tools: messages.tools.summary,
    recetas: messages.recetas.summary,
    colectivos: messages.colectivos.summary,
  };
}

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const messages = await getMessages(locale);
  const summary = summaries(messages);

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
      <SpotifySong />
    </ToolPage>
  );
}
