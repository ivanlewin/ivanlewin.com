import { connection } from "next/server";
import { Suspense } from "react";

import { getSong } from "@/utils/spotify";

import { NowPlaying, SongPlaceholder } from "./now-playing";

/**
 * My Spotify song, from the server. The page goes out at once with a placeholder of the same size,
 * and the song streams into the same response when Spotify answers. So the page never waits for
 * Spotify, and the first song is the current one, with no older copy to replace. The browser then
 * keeps it up to date (now-playing.tsx).
 */
export function SpotifySong() {
  return (
    <Suspense fallback={<SongPlaceholder />}>
      <SongOfThisRequest />
    </Suspense>
  );
}

async function SongOfThisRequest() {
  await connection();
  const song = await getSong().catch((error: unknown) => {
    // Without Spotify the page shows no song, and the browser tries again.
    console.error(error);
    return null;
  });
  return <NowPlaying initial={song} />;
}
