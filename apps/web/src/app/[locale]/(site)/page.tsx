import { CompanyLogo } from "@/components/company-logo";
import { formatRich } from "@/i18n/format";
import { LocaleLink } from "@/i18n/link";
import { isLocale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { buttonVariants } from "@ivanlewin/ui/button";
import { ExternalLink } from "@ivanlewin/ui/external-link";
import { ArrowRight } from "@ivanlewin/ui/icons";
import { notFound } from "next/navigation";

const LINKS = [
  "resume",
  "tools",
  "recetas",
  "colectivos",
  "metar",
  "oscars",
  "readinglist",
] as const;

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const messages = await getMessages(locale);

  return (
    // Optically centered: a little above the middle, because a centered block looks low.
    <div className="flex flex-1 flex-col items-center justify-center gap-6 px-6 pb-[12vh] text-center">
      <div className="flex animate-enter flex-col items-center gap-3">
        <h1 className="text-5xl font-semibold text-balance sm:text-6xl">{messages.meta.title}</h1>
        <p className="text-lg text-balance text-muted-foreground">
          {formatRich(messages.home.role, {
            company: (
              <ExternalLink href="https://endless.app">
                <CompanyLogo company="endless" />
                {"\u2060"}Endless
              </ExternalLink>
            ),
          })}
        </p>
      </div>
      <nav className="flex animate-enter flex-wrap justify-center gap-1">
        {LINKS.map((link) => (
          <LocaleLink key={link} href={`/${link}`} className={buttonVariants({ variant: "ghost" })}>
            {messages.nav[link]}
            <ArrowRight />
          </LocaleLink>
        ))}
      </nav>
    </div>
  );
}
