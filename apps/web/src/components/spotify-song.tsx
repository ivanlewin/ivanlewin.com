import { connection } from "next/server";

import { getSong } from "@/utils/spotify";

import { NowPlaying } from "./now-playing";

/**
 * My Spotify song, in the page's HTML, so the tile is there at first paint, without a layout
 * shift. It is the song of this request: the page renders on each request and keeps no copy, so a
 * reload never shows an older song. The browser then keeps it up to date (now-playing.tsx).
 */
export async function SpotifySong() {
  await connection();
  const song = await getSong().catch((error: unknown) => {
    // Without Spotify the page shows no song, and the browser tries again.
    console.error(error);
    return null;
  });
  return <NowPlaying initial={song} />;
}
