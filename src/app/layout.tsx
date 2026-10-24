import type { Metadata } from "next";
import { Schibsted_Grotesk, IBM_Plex_Mono } from "next/font/google";
import { Header } from "@/components/header";
import "./globals.css";

const sans = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-sans" });
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://recetas.ivanlewin.com"),
  title: { default: "Recetas — recipes at a glance", template: "%s · Recetas" },
  description:
    "A little recipe library, laid out in clear tables. Ingredients on the left. Every step in sight.",
};

const themeScript = `try{let t=localStorage.getItem('recetas-theme');document.documentElement.dataset.theme=t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'light'}catch{}`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${sans.variable} ${mono.variable}`}
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <a className="skip-link" href="#main">
          Skip to recipes
        </a>
        <Header />
        {children}
        <footer className="site-footer no-print">
          <span>A little library. A lot of good cooking.</span>
          <span>
            Table format inspired by{" "}
            <a
              href="https://www.cookingforengineers.com"
              target="_blank"
              rel="noreferrer"
            >
              Cooking for Engineers ↗
            </a>
          </span>
        </footer>
      </body>
    </html>
  );
}
