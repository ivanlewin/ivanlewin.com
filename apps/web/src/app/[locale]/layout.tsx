import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { TikTok_Sans } from "next/font/google";
import { notFound } from "next/navigation";

import { PreferenceScripts } from "@/components/preference-scripts";
import { SiteHeader } from "@/components/site-header";
import { PreferencesSync } from "@/components/texture";
import { I18nProvider } from "@/i18n/client";
import { LOCALES, isLocale, localizedPath } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";

import "../globals.css";

const sans = TikTok_Sans({
  subsets: ["latin"],
  variable: "--font-tiktok-sans",
  display: "swap",
  // Next has no metrics for this font, so it cannot size a fallback; the system font stands in.
  adjustFontFallback: false,
});

// No `dynamicParams = false` here: Next applies it to every route under this layout, and then a
// recipe added after the build is a 404. The proxy sends only `en` and `es` to `[locale]`, and the
// layout calls notFound() for any other value.
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const messages = await getMessages(locale);
  return {
    metadataBase: new URL("https://ivanlewin.com"),
    title: { default: messages.meta.title, template: `%s · ${messages.meta.title}` },
    description: messages.meta.description,
    icons: { icon: "/favicon.ico" },
    alternates: {
      languages: Object.fromEntries(LOCALES.map((l) => [l, localizedPath("/", l)])),
    },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const messages = await getMessages(locale);

  return (
    // data-scroll-behavior: the page scrolls smoothly (styles.css), and Next turns it off while it
    // changes pages, so a new page opens at its top at once.
    <html
      lang={locale}
      className={sans.variable}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <PreferenceScripts />
      </head>
      <body className="flex min-h-dvh flex-col">
        <PreferencesSync />
        <I18nProvider locale={locale} messages={messages}>
          <SiteHeader />
          {children}
        </I18nProvider>
        <Analytics />
      </body>
    </html>
  );
}
