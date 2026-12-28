"use client";

import { useSyncExternalStore } from "react";

import { DEFAULT_IDS } from "./stations";

// The airports the board shows. A small store, as two parts of the page read it: the board and
// the source link in the page's description, which opens the same airports on aviationweather.gov.

let shown = DEFAULT_IDS;
const listeners = new Set<() => void>();

export function setShownIds(ids: string[]) {
  shown = ids;
  for (const listener of listeners) listener();
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
}

export function useShownIds(): string[] {
  return useSyncExternalStore(
    subscribe,
    () => shown,
    () => DEFAULT_IDS,
  );
}
