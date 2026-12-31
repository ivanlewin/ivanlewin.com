import { unstable_rethrow } from "next/navigation";

import { spotifyClient } from "@/config/server";
import { getSong } from "@/utils/spotify";

import { NowPlaying } from "./now-playing";

/**
 * My Spotify song, in the page's HTML: the tile is there at first paint, without a layout shift.
 * The page that shows it sets how old the song can be (`revalidate`); the browser then asks for a
 * newer one.
 */
export async function SpotifySong() {
  // Without my Spotify app (allowed only outside production) there is no card, not even its frame.
  if (!spotifyClient()) return null;
  const song = await getSong().catch((error: unknown) => {
    // Next's own signals (such as "render this on each request") must pass through.
    unstable_rethrow(error);
    // Without Spotify the page shows no song, and the browser tries again.
    console.error(error);
    return null;
  });
  return <NowPlaying initial={song} />;
}
