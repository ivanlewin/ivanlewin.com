"use client";

import { useLayoutEffect, useSyncExternalStore, type ReactNode } from "react";

import { DARK_QUERY, STORAGE_KEY } from "./theme-constants";

// Light, dark or the system's choice: a local replacement for `next-themes`. `ThemeScript` runs in
// <head> before the first paint and puts `.dark` on <html>, so a page never flashes the other
// theme (theme-script.tsx). `useTheme` reads and changes the choice; it stays in sync across tabs.

export type ThemeChoice = "light" | "dark" | "system";

const CHANGE_EVENT = "themechange";

function readChoice(): ThemeChoice {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === "light" || stored === "dark" ? stored : "system";
  } catch {
    return "system";
  }
}

function apply(choice: ThemeChoice) {
  const dark = choice === "dark" || (choice === "system" && matchMedia(DARK_QUERY).matches);
  const root = document.documentElement;
  root.classList.toggle("dark", dark);
  root.style.colorScheme = dark ? "dark" : "light";
}

function subscribe(onChange: () => void) {
  const media = matchMedia(DARK_QUERY);
  const onSystemChange = () => {
    if (readChoice() === "system") apply("system");
    onChange();
  };
  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) return;
    apply(readChoice());
    onChange();
  };
  media.addEventListener("change", onSystemChange);
  window.addEventListener("storage", onStorage);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    media.removeEventListener("change", onSystemChange);
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

function setTheme(choice: ThemeChoice) {
  try {
    if (choice === "system") localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    // Storage can be blocked; the choice then holds for this page only.
  }
  apply(choice);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/**
 * Puts the theme back on <html> when React renders it again. A layout that renders <html> and
 * changes on navigation (such as a `[locale]` root layout, when the language changes) gives React
 * a new <html> without `.dark`, and `ThemeScript` runs only on the first load. A layout effect runs
 * before the paint, so the page does not flash. Render it in the layout that renders <html>.
 */
export function ThemeSync() {
  useLayoutEffect(() => apply(readChoice()), []);
  return null;
}

const noSubscribe = () => () => {};

/**
 * Keeps its children only in the server HTML and while React hydrates it. On any later render in
 * the browser it renders nothing. `ThemeScript` wraps its <script> in it: React warns about a
 * <script> it creates in the browser (one never runs there), which happens when a layout that
 * renders <html> renders again, such as on a language change.
 */
export function FirstLoadOnly({ children }: { children: ReactNode }) {
  const hydrating = useSyncExternalStore(
    noSubscribe,
    () => false,
    () => true,
  );
  return hydrating ? children : null;
}

/** The server knows no choice, so it renders "system"; the client corrects it after hydration. */
export function useTheme(): { theme: ThemeChoice; setTheme: (choice: ThemeChoice) => void } {
  const theme = useSyncExternalStore(subscribe, readChoice, () => "system" as const);
  return { theme, setTheme };
}

function subscribeDark(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

/**
 * Whether the page shows the dark theme now: the choice resolved against the system. For code
 * that paints outside CSS, such as a map canvas. On the server it is false.
 */
export function useIsDark(): boolean {
  return useSyncExternalStore(
    subscribeDark,
    () => document.documentElement.classList.contains("dark"),
    () => false,
  );
}
