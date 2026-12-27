"use client";

import { SiteFooter } from "@/components/site-footer";
import { useMessages } from "@/i18n/client";
import { LocaleLink } from "@/i18n/link";
import { buttonVariants } from "@ivanlewin/ui/button";
import { ArrowRight } from "@ivanlewin/ui/icons";

export default function NotFound() {
  const messages = useMessages();
  return (
    <>
      <main className="flex flex-1 flex-col items-center justify-center gap-4 px-6 pb-[12vh] text-center">
        <p className="text-sm font-medium text-muted-foreground tabular-nums">404</p>
        <h1 className="text-2xl font-semibold text-balance">{messages.notFound.title}</h1>
        <LocaleLink href="/" className={buttonVariants({ variant: "secondary" })}>
          {messages.notFound.home}
          <ArrowRight />
        </LocaleLink>
      </main>
      <SiteFooter />
    </>
  );
}
