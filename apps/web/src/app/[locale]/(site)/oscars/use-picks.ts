import { useEffect, useEffectEvent, useState } from "react";

import { forgetOld, readOld } from "@/utils/old-storage";

import { addMissingPicks, clearPicks, savePick } from "./actions";
import { cleanPicks, type Picks } from "./picks";

// One person's picks. They come from the server (Postgres); a change shows at once and is saved in
// the background, one pick at a time. The client sends the saves in order.

/** Where the picks were before they moved to the database, under the old app's key. */
const OLD_STORAGE_KEY = "oscar-predictions-2026";

export function usePicks(initial: Picks) {
  const [picks, setPicks] = useState(initial);
  /** True when a save failed: the page then shows what the database does not have. */
  const [failed, setFailed] = useState(false);

  function save(next: Picks, action: Promise<void>) {
    setPicks(next);
    action.catch(() => setFailed(true));
  }

  // Picks from this browser's localStorage move to the first ballot opened here. A pick in the
  // database wins over an old one.
  const moveOldPicks = useEffectEvent(() => {
    const old = cleanPicks(readOld(OLD_STORAGE_KEY));
    const missing = Object.keys(old).filter((id) => picks[id] === undefined);
    if (missing.length === 0) {
      forgetOld(OLD_STORAGE_KEY);
      return;
    }
    setPicks({ ...old, ...picks });
    addMissingPicks(old).then(
      () => forgetOld(OLD_STORAGE_KEY),
      () => setFailed(true),
    );
  });
  // oxlint-disable-next-line react/set-state-in-effect -- localStorage is known only in the browser
  useEffect(() => moveOldPicks(), []);

  return {
    picks,
    failed,
    pick: (categoryId: string, nominee: string) =>
      save({ ...picks, [categoryId]: nominee }, savePick(categoryId, nominee)),
    clear: (categoryId: string) => {
      const { [categoryId]: _removed, ...rest } = picks;
      save(rest, savePick(categoryId, null));
    },
    clearAll: () => save({}, clearPicks()),
  };
}
