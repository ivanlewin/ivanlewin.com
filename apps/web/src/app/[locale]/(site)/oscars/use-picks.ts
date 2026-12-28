import { useEffect, useEffectEvent, useState } from "react";

import { addMissingPicks, clearPicks, savePick } from "./actions";
import { cleanPicks, type Picks } from "./picks";

// One person's picks. They come from the server (Postgres); a change shows at once and is saved in
// the background, one pick at a time. The client sends the saves in order.

/** Where the picks were before they moved to the database, under the old app's key. */
const OLD_STORAGE_KEY = "oscar-predictions-2026";

/** Picks that were in this browser's localStorage. They move to the first ballot opened here. */
function oldPicks(): Picks {
  try {
    return cleanPicks(JSON.parse(localStorage.getItem(OLD_STORAGE_KEY) ?? "{}"));
  } catch {
    return {};
  }
}

function forgetOldPicks() {
  try {
    localStorage.removeItem(OLD_STORAGE_KEY);
  } catch {
    // Storage can be blocked; then there was nothing to move.
  }
}

export function usePicks(name: string, initial: Picks) {
  const [picks, setPicks] = useState(initial);
  /** True when a save failed: the page then shows what the database does not have. */
  const [failed, setFailed] = useState(false);

  function save(next: Picks, action: Promise<void>) {
    setPicks(next);
    action.catch(() => setFailed(true));
  }

  // A pick in the database wins over an old one in this browser.
  const moveOldPicks = useEffectEvent(() => {
    const old = oldPicks();
    const missing = Object.keys(old).filter((id) => picks[id] === undefined);
    if (missing.length === 0) {
      forgetOldPicks();
      return;
    }
    setPicks({ ...old, ...picks });
    addMissingPicks(name, old).then(
      () => forgetOldPicks(),
      () => setFailed(true),
    );
  });
  // oxlint-disable-next-line react/set-state-in-effect -- localStorage is known only in the browser
  useEffect(() => moveOldPicks(), []);

  return {
    picks,
    failed,
    pick: (categoryId: string, nominee: string) =>
      save({ ...picks, [categoryId]: nominee }, savePick(name, categoryId, nominee)),
    clear: (categoryId: string) => {
      const { [categoryId]: _removed, ...rest } = picks;
      save(rest, savePick(name, categoryId, null));
    },
    clearAll: () => save({}, clearPicks(name)),
  };
}
