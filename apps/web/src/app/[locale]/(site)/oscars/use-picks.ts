import { useSyncExternalStore } from "react";

import { cleanPicks, type Picks } from "./picks";

// Your picks live in this browser's localStorage, under the old app's key. The server knows none,
// so it renders an empty ballot and the browser fills it in after hydration.

const STORAGE_KEY = "oscar-predictions-2026";
const CHANGE_EVENT = "oscarpicks";
const NONE: Picks = {};

let lastRaw: string | null = null;
let lastPicks: Picks = NONE;

/** The same object while the stored text is the same, as useSyncExternalStore requires. */
function read(): Picks {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
  } catch {
    return lastPicks;
  }
  if (raw !== lastRaw) {
    lastRaw = raw;
    try {
      lastPicks = raw === null ? NONE : cleanPicks(JSON.parse(raw));
    } catch {
      lastPicks = NONE;
    }
  }
  return lastPicks;
}

function write(picks: Picks) {
  try {
    if (Object.keys(picks).length === 0) localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, JSON.stringify(picks));
  } catch {
    // Storage can be blocked; the picks then last until the page closes.
    lastPicks = picks;
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

export function usePicks() {
  const picks = useSyncExternalStore(subscribe, read, () => NONE);
  return {
    picks,
    pick: (categoryId: string, nominee: string) => write({ ...read(), [categoryId]: nominee }),
    clear: (categoryId: string) => {
      const { [categoryId]: _removed, ...rest } = read();
      write(rest);
    },
    clearAll: () => write({}),
  };
}
