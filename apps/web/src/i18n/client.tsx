"use client";

import { createContext, use, type ReactNode } from "react";

import type { Locale } from "./config";
import type { Messages } from "./messages/en";

const I18nContext = createContext<{ locale: Locale; messages: Messages } | null>(null);

/** Gives the client components below it the page's locale and messages. */
export function I18nProvider({
  locale,
  messages,
  children,
}: {
  locale: Locale;
  messages: Messages;
  children: ReactNode;
}) {
  return <I18nContext value={{ locale, messages }}>{children}</I18nContext>;
}

function useI18n() {
  const value = use(I18nContext);
  if (!value) throw new Error("useMessages and useLocale need an I18nProvider above them.");
  return value;
}

export function useMessages(): Messages {
  return useI18n().messages;
}

export function useLocale(): Locale {
  return useI18n().locale;
}
