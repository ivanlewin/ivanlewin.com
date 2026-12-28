"use client";

import { useLayoutEffect, useSyncExternalStore } from "react";

import { ThemeSync } from "@ivanlewin/ui/theme";

import { TEXTURE_KEY } from "./texture-constants";

// The visitor's choice of texture (globals.css): on, the base is paper and the text has grain;
// off, the base is a solid color and the text is plain. "off" puts `data-texture="off"` on <html>;
// `PreferenceScripts` does it before the first paint, and the choice syncs across tabs.

const CHANGE_EVENT = "texturechange";

function readOn(): boolean {
  try {
    return localStorage.getItem(TEXTURE_KEY) !== "off";
  } catch {
    return true;
  }
}

function apply(on: boolean) {
  const root = document.documentElement;
  if (on) delete root.dataset.texture;
  else root.dataset.texture = "off";
}

function subscribe(onChange: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key !== TEXTURE_KEY) return;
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

function setTexture(on: boolean) {
  try {
    if (on) localStorage.removeItem(TEXTURE_KEY);
    else localStorage.setItem(TEXTURE_KEY, "off");
  } catch {
    // Storage can be blocked; the choice then holds for this page only.
  }
  apply(on);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function TextureSync() {
  useLayoutEffect(() => apply(readOn()), []);
  return null;
}

/**
 * Puts the theme and the texture choice back on <html> when React renders it again (see
 * `ThemeSync`). Render it in the layout that renders <html>.
 */
export function PreferencesSync() {
  return (
    <>
      <ThemeSync />
      <TextureSync />
    </>
  );
}

/** The server knows no choice, so it renders "on"; the client corrects it after hydration. */
export function useTexture(): { on: boolean; setTexture: (on: boolean) => void } {
  const on = useSyncExternalStore(subscribe, readOn, () => true);
  return { on, setTexture };
}
