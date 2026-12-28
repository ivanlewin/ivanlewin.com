"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import { useLocale, useMessages } from "@/i18n/client";
import { LOCALES, LOCALE_COOKIE, localizedPath, stripLocale } from "@/i18n/config";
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
 * A gear that opens the visitor's preferences: language, theme and texture. Each row shows the
 * current value, and a click moves to the next one. Theme and texture keep the menu open, so the
 * visitor sees the change at once; the language row is a link to the same page in the next
 * language, and it saves the choice for the proxy.
 */
export function PreferencesMenu() {
  const messages = useMessages();
  const locale = useLocale();
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const texture = useTexture();
  const nextLocale = LOCALES[(LOCALES.indexOf(locale) + 1) % LOCALES.length] ?? LOCALES[0];
  const ThemeIcon = THEME_ICONS[theme];

  function rememberLocale() {
    // oxlint-disable-next-line unicorn/no-document-cookie -- one first-party cookie, read by the proxy
    document.cookie = `${LOCALE_COOKIE}=${nextLocale}; path=/; max-age=${ONE_YEAR}; samesite=lax`;
  }

  return (
    <Menu>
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
          closeOnClick
          render={
            <Link
              href={localizedPath(stripLocale(pathname), nextLocale) as never}
              hrefLang={nextLocale}
              onClick={rememberLocale}
            />
          }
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
