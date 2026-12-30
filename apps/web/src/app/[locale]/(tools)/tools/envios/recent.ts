import { useSyncExternalStore } from "react";

import { isCorreoKind, isCourier, isValidCode, type Lookup } from "./shipments";

// The numbers this browser looked up last, newest first, with the state each one had then. They
// stay in this browser only (localStorage). The server knows none, so it renders an empty list.

export type RecentShipment = Lookup & { status: string | null; delivered: boolean };

const STORAGE_KEY = "envios-recent";
const CHANGE_EVENT = "enviosrecent";
const MAX = 10;
const NONE: RecentShipment[] = [];

// useSyncExternalStore needs the same array while the stored text is the same.
let cache: { raw: string | null; list: RecentShipment[] } = { raw: null, list: NONE };

function isRecent(value: unknown): value is RecentShipment {
  if (typeof value !== "object" || value === null) return false;
  const item = value as Record<string, unknown>;
  return (
    isCourier(item.courier) &&
    typeof item.code === "string" &&
    isValidCode(item.code) &&
    isCorreoKind(item.kind) &&
    (item.status === null || typeof item.status === "string") &&
    typeof item.delivered === "boolean"
  );
}

function read(): RecentShipment[] {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
  } catch {
    return NONE;
  }
  if (raw === cache.raw) return cache.list;
  let list = NONE;
  try {
    const parsed: unknown = JSON.parse(raw ?? "[]");
    list = Array.isArray(parsed) ? parsed.filter((item) => isRecent(item)).slice(0, MAX) : NONE;
  } catch {
    // A broken entry: start again.
  }
  cache = { raw, list };
  return list;
}

function write(list: RecentShipment[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Storage can be blocked; the list then stays empty.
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

const same = (a: Lookup, b: Lookup) => a.courier === b.courier && a.code === b.code;

/** Puts a lookup first in the list, with its latest state. */
export function rememberShipment(item: RecentShipment) {
  write([item, ...read().filter((other) => !same(other, item))].slice(0, MAX));
}

export function forgetShipment(item: Lookup) {
  write(read().filter((other) => !same(other, item)));
}

export function useRecentShipments(): RecentShipment[] {
  return useSyncExternalStore(subscribe, read, () => NONE);
}
