import { LocaleLink } from "@/i18n/link";
import { isLocale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { buttonVariants } from "@ivanlewin/ui/button";
import { ArrowRight } from "@ivanlewin/ui/icons";
import { notFound } from "next/navigation";

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const messages = await getMessages(locale);

  return (
    // Optically centered: a little above the middle, because a centered block looks low.
    <div className="flex flex-1 flex-col items-center justify-center gap-6 px-6 pb-[12vh] text-center">
      <div className="flex animate-enter flex-col items-center gap-3">
        <h1 className="text-5xl font-semibold text-balance sm:text-6xl">{messages.meta.title}</h1>
        <p className="text-lg text-balance text-muted-foreground">{messages.home.role}</p>
      </div>
      <LocaleLink
        href="/tools"
        className={buttonVariants({ variant: "ghost", className: "animate-enter" })}
      >
        {messages.nav.tools}
        <ArrowRight />
      </LocaleLink>
    </div>
  );
}
