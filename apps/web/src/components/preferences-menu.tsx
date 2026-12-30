"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type MouseEvent, type ReactNode } from "react";

import { useLocale, useMessages, usePagePath } from "@/i18n/client";
import { LOCALES, LOCALE_COOKIE, localizedPath } from "@/i18n/config";
import { Button } from "@ivanlewin/ui/button";
import { Blend, Globe, Monitor, Moon, Settings, Sun } from "@ivanlewin/ui/icons";
import { Menu, MenuContent, MenuItem, MenuLinkItem, MenuTrigger } from "@ivanlewin/ui/menu";
import { useTheme, type ThemeChoice } from "@ivanlewin/ui/theme";

import { useTexture } from "./texture";

const ONE_YEAR = 60 * 60 * 24 * 365;
const THEME_ICONS = { light: Sun, dark: Moon, system: Monitor } satisfies Record<
  ThemeChoice,
  unknown
>;
/** The order a click goes through: system, light, dark, then system again. */
const NEXT_THEME = { system: "light", light: "dark", dark: "system" } as const satisfies Record<
  ThemeChoice,
  ThemeChoice
>;

/**
 * A language change rebuilds the whole page, as the locale is the root layout's segment, and so
 * this menu too. This flag survives the rebuild (the navigation is client-side), so the new menu
 * opens where the old one was.
 */
let reopen = false;

/**
 * A gear that opens the visitor's preferences: language, theme and texture. Each row shows the
 * current value, and a click moves to the next one. Theme and texture keep the menu open, so the
 * visitor sees the change at once. The language row is a link to the same page in the next
 * language: it saves the choice for the proxy, keeps the query, the hash and the scroll position,
 * and the menu stays open across the change.
 */
export function PreferencesMenu() {
  const messages = useMessages();
  const locale = useLocale();
  const { theme, setTheme } = useTheme();
  const texture = useTexture();
  const nextLocale = LOCALES[(LOCALES.indexOf(locale) + 1) % LOCALES.length] ?? LOCALES[0];
  const ThemeIcon = THEME_ICONS[theme];
  const router = useRouter();
  const href = localizedPath(usePagePath(), nextLocale);
  // Read only here: Strict Mode calls an initializer twice, so the effect below clears the flag.
  const [open, setOpen] = useState(() => reopen);
  useEffect(() => {
    reopen = false;
  }, []);

  function changeLanguage(event: MouseEvent<HTMLAnchorElement>) {
    // On ivanlewin.com, the choice also holds on the tools' subdomains.
    const domain = location.hostname.endsWith("ivanlewin.com") ? "; domain=ivanlewin.com" : "";
    // oxlint-disable-next-line unicorn/no-document-cookie -- one first-party cookie, read by the proxy
    document.cookie = `${LOCALE_COOKIE}=${nextLocale}; path=/; max-age=${ONE_YEAR}; samesite=lax${domain}`;
    // A plain click navigates here, with the query and hash the link's href does not know.
    // Other clicks (a new tab, for example) keep the link's own behavior.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0)
      return;
    event.preventDefault();
    reopen = true;
    router.push(`${href}${location.search}${location.hash}` as never, { scroll: false });
  }

  return (
    <Menu open={open} onOpenChange={setOpen}>
      <MenuTrigger
        render={
          <Button variant="muted" size="icon-sm" title={messages.preferences.label}>
            <Settings />
            <span className="sr-only">{messages.preferences.label}</span>
          </Button>
        }
      />
      <MenuContent className="min-w-56">
        <MenuLinkItem
          render={<Link href={href as never} hrefLang={nextLocale} onClick={changeLanguage} />}
        >
          <Row icon={<Globe />} label={messages.language.label}>
            {messages.language.names[locale]}
          </Row>
        </MenuLinkItem>
        <MenuItem closeOnClick={false} onClick={() => setTheme(NEXT_THEME[theme])}>
          <Row icon={<ThemeIcon />} label={messages.theme.label}>
            {messages.theme[theme]}
          </Row>
        </MenuItem>
        <MenuItem closeOnClick={false} onClick={() => texture.setTexture(!texture.on)}>
          <Row icon={<Blend />} label={messages.texture.label}>
            {texture.on ? messages.texture.on : messages.texture.off}
          </Row>
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}

function Row({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <>
      {icon}
      <span className="flex-1">{label}</span>
      <span className="font-normal text-muted-foreground">{children}</span>
    </>
  );
}
