import { useSyncExternalStore } from "react";

// The name of the last ballot opened in this browser, so the name form and the compare page know
// who "you" are. It is a convenience, not a sign-in.

const STORAGE_KEY = "oscars-name";
const CHANGE_EVENT = "oscarsname";

function read(): string {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

/** The remembered name, or "" (also on the server). */
export function useMyName(): string {
  return useSyncExternalStore(subscribe, read, () => "");
}

export function rememberName(name: string) {
  try {
    localStorage.setItem(STORAGE_KEY, name);
  } catch {
    // Storage can be blocked; the name form then starts empty.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}
