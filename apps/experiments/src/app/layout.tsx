import type { Metadata } from "next";
import { TikTok_Sans } from "next/font/google";
import type { ReactNode } from "react";

import { ThemeScript } from "@ivanlewin/ui/theme-script";

import "./globals.css";

const sans = TikTok_Sans({
  subsets: ["latin"],
  variable: "--font-tiktok-sans",
  display: "swap",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: { default: "Experiments", template: "%s · Experiments" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={sans.variable} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body className="flex min-h-dvh flex-col">{children}</body>
    </html>
  );
}
