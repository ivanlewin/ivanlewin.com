"use client";

import { useEffect, useEffectEvent, useState } from "react";

import { useLocale, useMessages } from "@/i18n/client";
import { format } from "@/i18n/format";
import { songKey, type Song } from "@/utils/song";
import { ArrowUpRight, Music } from "@ivanlewin/ui/icons";

/** The section asks for the song again this often while the page is visible. */
const REFRESH_EVERY_MS = 30 * 1000;
/** A song checked longer ago than this is not "now" any more: it may have stopped. */
const LIVE_FOR_MS = 2 * 60 * 1000;

/** "3 minutes ago", in the page's language, as seen at the time `now`. */
function ago(date: string, now: number, locale: string): string {
  const seconds = (new Date(date).getTime() - now) / 1000;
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

/**
 * The song that plays now on my Spotify, else the last one I played. The page's HTML has the song
 * from when the page was made, so the tile is there at first paint, without a layout shift. Then
 * the browser asks /api/spotify for the latest song, at once, every 30 s and when the tab comes
 * back. The first request tells the server which song the page showed: when it changed, the
 * server makes the page again, so the next reload shows the latest song at once.
 */
export function NowPlaying({ initial }: { initial: Song | null }) {
  const text = useMessages().home.song;
  const locale = useLocale();
  const [song, setSong] = useState(initial);
  // The time the text is relative to. The server and the hydration use the time of the check,
  // so their HTML is the same; after hydration it is the real time.
  const [now, setNow] = useState(() => (initial ? Date.parse(initial.checkedAt) : 0));

  const load = useEffectEvent(async (first: boolean) => {
    if (document.visibilityState !== "visible") return;
    const query = first ? `?shown=${encodeURIComponent(songKey(initial))}` : "";
    try {
      const response = await fetch(`/api/spotify${query}`);
      if (response.ok) setSong(((await response.json()) as { song: Song | null }).song);
    } catch {
      // Keep the song that shows. The next refresh tries again.
    }
    setNow(Date.now());
  });
  useEffect(() => {
    // oxlint-disable-next-line react/set-state-in-effect -- the clock is known only in the browser
    setNow(Date.now());
    void load(true);
    const timer = setInterval(() => void load(false), REFRESH_EVERY_MS);
    const onVisible = () => void load(false);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  if (!song) return null;

  // An old page (the first visit after a quiet time gets the old page while a new one is made)
  // does not say "now" about a song that may have stopped.
  const live = now - Date.parse(song.checkedAt) < LIVE_FOR_MS;
  let status = text.lastNoTime;
  if (song.playedAt) status = format(text.last, { time: ago(song.playedAt, now, locale) });
  else if (live) status = song.playing ? text.now : text.paused;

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
