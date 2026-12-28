"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { useLocale, useMessages } from "@/i18n/client";
import { LOCALES, LOCALE_COOKIE, localizedPath, stripLocale } from "@/i18n/config";
import { buttonVariants } from "@ivanlewin/ui/button";
import { Globe } from "@ivanlewin/ui/icons";

const ONE_YEAR = 60 * 60 * 24 * 365;

/**
 * Shows the language of the page; a click goes to the same page in the next language (EN, ES,
 * EN...). It is a link, so it works before the scripts load, and it saves the choice for the proxy.
 */
export function LanguageToggle() {
  const locale = useLocale();
  const messages = useMessages();
  const pathname = usePathname();
  const next = LOCALES[(LOCALES.indexOf(locale) + 1) % LOCALES.length] ?? LOCALES[0];

  function remember() {
    // oxlint-disable-next-line unicorn/no-document-cookie -- one first-party cookie, read by the proxy
    document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=${ONE_YEAR}; samesite=lax`;
  }

  return (
    <Link
      href={localizedPath(stripLocale(pathname), next) as never}
      hrefLang={next}
      title={messages.language.names[next]}
      onClick={remember}
      className={buttonVariants({ variant: "muted", size: "sm" })}
    >
      <Globe />
      <span className="sr-only">{messages.language.label}: </span>
      {locale.toUpperCase()}
    </Link>
  );
}
