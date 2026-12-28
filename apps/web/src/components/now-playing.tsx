"use client";

import { useEffect, useEffectEvent, useState, useSyncExternalStore } from "react";

import { useLocale, useMessages } from "@/i18n/client";
import { format } from "@/i18n/format";
import type { Song } from "@/utils/spotify";
import { ArrowUpRight, Music } from "@ivanlewin/ui/icons";

/** The section asks for the song again this often while the page is visible. */
const REFRESH_EVERY_MS = 60 * 1000;

/** "3 minutes ago", in the page's language. */
function ago(date: string, locale: string): string {
  const seconds = (new Date(date).getTime() - Date.now()) / 1000;
  const units = [
    ["day", 86_400],
    ["hour", 3600],
    ["minute", 60],
  ] as const;
  const formatter = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
  for (const [unit, size] of units) {
    if (Math.abs(seconds) >= size) return formatter.format(Math.round(seconds / size), unit);
  }
  return formatter.format(0, "minute");
}

function subscribeToNothing() {
  return () => {};
}

/** False in the server's HTML and during hydration, true after. */
function useHydrated(): boolean {
  return useSyncExternalStore(
    subscribeToNothing,
    () => true,
    () => false,
  );
}

/**
 * The song that plays now on my Spotify, else the last one I played. Stale while it revalidates:
 * the page's HTML has the song from when the page was built (at most a minute old), so the tile
 * takes its place at once, without a layout shift; then the browser asks /api/spotify for a
 * newer one. When Spotify has no song, the section does not show.
 */
export function NowPlaying({ initial }: { initial: Song | null }) {
  const text = useMessages().home.song;
  const locale = useLocale();
  const hydrated = useHydrated();
  const [song, setSong] = useState(initial);
  /**
   * True after an answer from /api/spotify, which is at most 30 s old. The page's own song can be
   * hours old (the first visit after a quiet time gets the old page while a new one is made), so
   * it never says "now".
   */
  const [live, setLive] = useState(false);

  const load = useEffectEvent(async () => {
    if (document.visibilityState !== "visible") return;
    try {
      const response = await fetch("/api/spotify");
      if (!response.ok) return;
      setSong(((await response.json()) as { song: Song | null }).song);
      setLive(true);
    } catch {
      // Keep the song that shows. The next refresh tries again.
    }
  });
  useEffect(() => {
    // oxlint-disable-next-line react/set-state-in-effect -- the state changes after the fetch, not at once
    void load();
    const timer = setInterval(() => void load(), REFRESH_EVERY_MS);
    return () => clearInterval(timer);
  }, []);

  // No song in the page's HTML (Spotify failed while the page was made): an empty frame of the
  // card's size holds its place until the first answer, so the cards after it don't move.
  if (!song && !live) {
    return (
      <div aria-hidden className="flex flex-col gap-3">
        <span className="h-5" />
        <span className="h-20 rounded-xl surface-tile" />
      </div>
    );
  }
  if (!song) return null;

  // The time is relative to now, which the HTML cannot know: it shows after hydration.
  // Until the answer is known to be recent, a playing or paused song is only "last played".
  let status = text.lastNoTime;
  if (song.playedAt && hydrated) status = format(text.last, { time: ago(song.playedAt, locale) });
  else if (!song.playedAt && live) status = song.playing ? text.now : text.paused;

  return (
    <section aria-label={text.label} className="flex flex-col gap-3">
      <h2 className="flex items-center gap-2 text-sm text-muted-foreground">
        {song.playing && live ? (
          <span aria-hidden className="size-2 rounded-full bg-success" />
        ) : null}
        {status}
      </h2>
      <a
        href={song.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-4 rounded-xl p-3 pe-5 surface-tile transition-colors duration-hover hover:bg-muted focus-ring"
      >
        {song.image ? (
          // oxlint-disable-next-line nextjs/no-img-element -- a small cover from Spotify's CDN; next/image would only resize it again
          <img
            src={song.image}
            alt=""
            width={56}
            height={56}
            className="size-14 shrink-0 rounded-md bg-muted object-cover"
          />
        ) : (
          <span className="flex size-14 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
            <Music className="size-6" />
          </span>
        )}
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="truncate font-medium">{song.title}</span>
          <span className="truncate text-sm text-muted-foreground">
            {song.artists} · {song.album}
          </span>
        </span>
        <span className="sr-only">{text.open}</span>
        <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-colors duration-hover group-hover:text-foreground" />
      </a>
    </section>
  );
}
