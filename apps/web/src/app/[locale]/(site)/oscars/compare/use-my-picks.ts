import { useEffect, useState } from "react";

import { openBallot } from "../actions";
import { useMyName } from "../my-name";
import type { Picks } from "../picks";

/**
 * The picks of the last ballot opened in this browser, from the database. "none" when no ballot
 * was opened here; null while they load.
 */
export function useMyPicks(): Picks | "none" | null {
  const myName = useMyName();
  const [loaded, setLoaded] = useState<{ name: string; picks: Picks } | null>(null);
  useEffect(() => {
    if (!myName) return;
    let current = true;
    openBallot(myName).then(
      (ballot) => {
        if (current) setLoaded({ name: myName, picks: ballot.picks });
      },
      () => {
        // Without your picks, the page shows the friend's next to an empty ballot.
        if (current) setLoaded({ name: myName, picks: {} });
      },
    );
    return () => {
      current = false;
    };
  }, [myName]);

  if (!myName) return "none";
  return loaded?.name === myName ? loaded.picks : null;
}
