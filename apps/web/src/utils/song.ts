// The song that the home page shows, shared by the server (spotify.ts, /api/spotify) and the
// browser (now-playing.tsx).

export type Song = {
  title: string;
  artists: string;
  album: string;
  /** The album cover, about 300 px wide. */
  image: string | null;
  url: string;
  /** True while the song plays. */
  playing: boolean;
  /** When the song stopped, as an ISO date. Null while it plays or is paused. */
  playedAt: string | null;
  /** When the server asked Spotify, as an ISO date. A cached page can show an old answer. */
  checkedAt: string;
};

/** What the tile shows: a new key means a different song, or the same song started or stopped. */
export function songKey(song: Song | null): string {
  return song ? `${song.url} ${song.playing ? "playing" : "stopped"}` : "none";
}
