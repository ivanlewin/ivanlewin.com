// A page's data from the time before the database, when it was in this browser's localStorage.
// The page moves it to the database once, then forgets it.

/** The parsed value under `key`, or null when there is none (or storage is blocked). */
export function readOld(key: string): unknown {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "null");
  } catch {
    return null;
  }
}

export function forgetOld(key: string) {
  try {
    localStorage.removeItem(key);
  } catch {
    // Storage can be blocked; then there was nothing to move.
  }
}
