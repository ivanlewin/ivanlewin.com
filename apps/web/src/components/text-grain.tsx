"use client";

import { useLayoutEffect, useSyncExternalStore } from "react";

import { ThemeSync } from "@ivanlewin/ui/theme";

import { GRAIN_KEY } from "./text-grain-constants";

// The visitor's choice to show the text grain (globals.css) or not. "off" puts `data-grain="off"`
// on <html>; `TextGrainScript` does it before the first paint, and the choice syncs across tabs.

const CHANGE_EVENT = "graintextchange";

function readOn(): boolean {
  try {
    return localStorage.getItem(GRAIN_KEY) !== "off";
  } catch {
    return true;
  }
}

function apply(on: boolean) {
  const root = document.documentElement;
  if (on) delete root.dataset.grain;
  else root.dataset.grain = "off";
}

function subscribe(onChange: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key !== GRAIN_KEY) return;
    apply(readOn());
    onChange();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

function setGrain(on: boolean) {
  try {
    if (on) localStorage.removeItem(GRAIN_KEY);
    else localStorage.setItem(GRAIN_KEY, "off");
  } catch {
    // Storage can be blocked; the choice then holds for this page only.
  }
  apply(on);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function TextGrainSync() {
  useLayoutEffect(() => apply(readOn()), []);
  return null;
}

/**
 * Puts the theme and the grain choice back on <html> when React renders it again (see
 * `ThemeSync`). Render it in the layout that renders <html>.
 */
export function PreferencesSync() {
  return (
    <>
      <ThemeSync />
      <TextGrainSync />
    </>
  );
}

/** The server knows no choice, so it renders "on"; the client corrects it after hydration. */
export function useTextGrain(): { on: boolean; setGrain: (on: boolean) => void } {
  const on = useSyncExternalStore(subscribe, readOn, () => true);
  return { on, setGrain };
}
