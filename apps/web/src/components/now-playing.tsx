"use client";

import { useEffect, useEffectEvent, useState } from "react";

import { useLocale, useMessages } from "@/i18n/client";
import { format } from "@/i18n/format";
import type { Song } from "@/utils/spotify";
import { ArrowUpRight, Music } from "@ivanlewin/ui/icons";

/** The section asks for the song again this often while the page is visible. */
const REFRESH_EVERY_MS = 30 * 1000;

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

/** The section's size and shape while the song streams in, so the song takes its place without a shift. */
export function SongPlaceholder() {
  return (
    <div aria-hidden className="flex flex-col gap-3">
      <span className="h-5 w-48 rounded-md bg-muted" />
      <span className="h-20 rounded-xl surface-tile" />
    </div>
  );
}

/**
 * The song that plays now on my Spotify, else the last one I played. The page gives the song of its
 * request (spotify-song.tsx); the browser asks /api/spotify again every 30 s and when the tab comes
 * back. When Spotify has no song, the section does not show.
 */
export function NowPlaying({ initial }: { initial: Song | null }) {
  const text = useMessages().home.song;
  const locale = useLocale();
  const [song, setSong] = useState(initial);

  const load = useEffectEvent(async () => {
    if (document.visibilityState !== "visible") return;
    try {
      const response = await fetch("/api/spotify");
      if (response.ok) setSong(((await response.json()) as { song: Song | null }).song);
    } catch {
      // Keep the song that shows. The next refresh tries again.
    }
  });
  useEffect(() => {
    const timer = setInterval(() => void load(), REFRESH_EVERY_MS);
    const onVisible = () => void load();
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  if (!song) return null;

  let status = text.paused;
  if (song.playing) status = text.now;
  else if (song.playedAt) status = format(text.last, { time: ago(song.playedAt, locale) });

  return (
    <section aria-label={text.label} className="flex flex-col gap-3">
      {/* "3 minutes ago" can differ by a minute in the browser; the server's text stays until the next refresh. */}
      <h2
        className="flex items-center gap-2 text-sm text-muted-foreground"
        suppressHydrationWarning
      >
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
