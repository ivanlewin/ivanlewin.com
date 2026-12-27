"use client";

import { usePathname, useRouter } from "next/navigation";

import { useLocale, useMessages } from "@/i18n/client";
import { LOCALES, LOCALE_COOKIE, isLocale, localizedPath, stripLocale } from "@/i18n/config";
import { Button } from "@ivanlewin/ui/button";
import { Globe } from "@ivanlewin/ui/icons";
import {
  Menu,
  MenuContent,
  MenuLabel,
  MenuRadioGroup,
  MenuRadioItem,
  MenuTrigger,
} from "@ivanlewin/ui/menu";

const ONE_YEAR = 60 * 60 * 24 * 365;

export function LanguageMenu() {
  const locale = useLocale();
  const messages = useMessages();
  const pathname = usePathname();
  const router = useRouter();

  function choose(value: unknown) {
    if (!isLocale(value) || value === locale) return;
    // oxlint-disable-next-line unicorn/no-document-cookie -- one first-party cookie, read by the proxy
    document.cookie = `${LOCALE_COOKIE}=${value}; path=/; max-age=${ONE_YEAR}; samesite=lax`;
    router.push(localizedPath(stripLocale(pathname), value) as never);
  }

  return (
    <Menu>
      <MenuTrigger
        render={
          <Button variant="muted" size="sm" aria-label={messages.language.label}>
            <Globe />
            <span className="max-sm:hidden">{messages.language.names[locale]}</span>
          </Button>
        }
      />
      <MenuContent>
        <MenuRadioGroup value={locale} onValueChange={choose}>
          <MenuLabel>{messages.language.label}</MenuLabel>
          {LOCALES.map((value) => (
            <MenuRadioItem key={value} value={value} lang={value}>
              {messages.language.names[value]}
            </MenuRadioItem>
          ))}
        </MenuRadioGroup>
      </MenuContent>
    </Menu>
  );
}
