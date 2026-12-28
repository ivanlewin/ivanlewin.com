import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { TikTok_Sans } from "next/font/google";
import { notFound } from "next/navigation";

import { SiteHeader } from "@/components/site-header";
import { I18nProvider } from "@/i18n/client";
import { LOCALES, isLocale, localizedPath } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { ThemeSync } from "@ivanlewin/ui/theme";
import { ThemeScript } from "@ivanlewin/ui/theme-script";

import "../globals.css";

const sans = TikTok_Sans({
  subsets: ["latin"],
  variable: "--font-tiktok-sans",
  display: "swap",
  // Next has no metrics for this font, so it cannot size a fallback; the system font stands in.
  adjustFontFallback: false,
});

export const dynamicParams = false;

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
    <html lang={locale} className={sans.variable} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body className="flex min-h-dvh flex-col">
        <ThemeSync />
        <I18nProvider locale={locale} messages={messages}>
          <SiteHeader />
          {children}
        </I18nProvider>
        <Analytics />
      </body>
    </html>
  );
}
