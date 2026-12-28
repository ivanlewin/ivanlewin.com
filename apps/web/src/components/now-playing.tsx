"use client";

import { useEffect, useEffectEvent, useState } from "react";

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

/**
 * The song that plays now on my Spotify, else the last one I played. It comes from /api/spotify
 * after the page loads, so the home page stays static. When Spotify does not answer, the section
 * does not show.
 */
export function NowPlaying() {
  const text = useMessages().home.song;
  const locale = useLocale();
  const [song, setSong] = useState<Song | null>(null);

  const load = useEffectEvent(async () => {
    if (document.visibilityState !== "visible") return;
    try {
      const response = await fetch("/api/spotify");
      if (!response.ok) return;
      setSong(((await response.json()) as { song: Song | null }).song);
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

  if (!song) return null;

  const status = song.playing
    ? text.now
    : song.playedAt
      ? format(text.last, { time: ago(song.playedAt, locale) })
      : text.paused;

  return (
    <section aria-label={text.label} className="flex flex-col gap-3">
      <h2 className="flex items-center gap-2 text-sm text-muted-foreground">
        {song.playing ? <span aria-hidden className="size-2 rounded-full bg-success" /> : null}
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
            loading="lazy"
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
