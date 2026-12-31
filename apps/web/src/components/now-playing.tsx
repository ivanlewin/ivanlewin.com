"use client";

import { type ReactNode, useEffect, useEffectEvent, useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

import { useLocale, useMessages } from "@/i18n/client";
import { formatRich } from "@/i18n/format";
import type { Song } from "@/utils/spotify";
import { ArrowUpRight, Music } from "@ivanlewin/ui/icons";

/** The section asks for the song again this often while the page is visible. */
const REFRESH_EVERY_MS = 60 * 1000;

/**
 * The first request waits this long after the page shows. A change at once looks like the page
 * correcting itself while it loads; a change a moment later reads as news.
 */
const FIRST_REFRESH_AFTER_MS = 1500;

const UNITS = [
  ["day", 86_400],
  ["hour", 3600],
  ["minute", 60],
] as const;

/** "3 minutes ago" at the time `now`, in the page's language. */
function ago(date: string, locale: string, now: number): string {
  const seconds = (new Date(date).getTime() - now) / 1000;
  const formatter = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
  for (const [unit, size] of UNITS) {
    if (Math.abs(seconds) >= size) return formatter.format(Math.round(seconds / size), unit);
  }
  return formatter.format(0, "minute");
}

/**
 * The same as `ago`, as plain ES5 in a string: it runs in the page's HTML before the first paint and
 * puts the right time in the <time> before it. The HTML can be hours old (the first visit after a
 * quiet time gets the old page while a new one is made), so its own time can be wrong.
 */
function agoScript(locale: string): string {
  return `(function(){try{var e=document.currentScript.parentNode.querySelector("time");var s=(new Date(e.dateTime).getTime()-Date.now())/1000;var f=new Intl.RelativeTimeFormat(${JSON.stringify(locale)},{numeric:"auto"});var u=${JSON.stringify(UNITS)};for(var i=0;i<u.length;i++){if(Math.abs(s)>=u[i][1]){e.textContent=f.format(Math.round(s/u[i][1]),u[i][0]);return}}e.textContent=f.format(0,"minute")}catch(_){}})()`;
}

type Kind = "none" | "last" | "lastNoTime" | "now" | "paused";

/** Which heading shows. Until the song is known to be recent, playing or paused is only "last played". */
function kindOf(song: Song | null, live: boolean): Kind {
  if (!song) return "none";
  if (song.playedAt) return "last";
  if (live) return song.playing ? "now" : "paused";
  return "lastNoTime";
}

/** What the section shows, as one string: when it changes, the section crossfades. */
function shown(song: Song | null, live: boolean): string {
  return [kindOf(song, live), song?.url, song?.playedAt].join(" ");
}

/**
 * Runs `update` in a view transition: the browser crossfades the section from the old picture to
 * the new one (CSS: ::view-transition-group(now-playing)). Without the API, or with reduced motion,
 * the section changes at once. The section has its view-transition-name only during the transition
 * (`data-song-crossfade` on <html>, globals.css): the name makes a stacking context, which would keep
 * the album cover under the text grain.
 */
function crossfade(update: () => void) {
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    update();
    return;
  }
  const root = document.documentElement;
  root.dataset.songCrossfade = "";
  const transition = document.startViewTransition(() => flushSync(update));
  void transition.finished.finally(() => delete root.dataset.songCrossfade);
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
  /**
   * The time that "3 minutes ago" counts from. It is state, and not Date.now() during render: the
   * React Compiler keeps a render's result while its inputs stay the same, so the text would stop
   * at its first value. Each refresh moves it on.
   */
  const [now, setNow] = useState(() => Date.now());

  const load = useEffectEvent(async () => {
    if (document.visibilityState !== "visible") return;
    try {
      const response = await fetch("/api/spotify");
      if (!response.ok) return;
      const next = ((await response.json()) as { song: Song | null }).song;
      const update = () => {
        setSong(next);
        setLive(true);
      };
      // Only a visible change crossfades; the same song again changes nothing on the screen.
      if (shown(next, true) === shown(song, live)) update();
      else crossfade(update);
    } catch {
      // Keep the song that shows. The next refresh tries again.
    }
  });
  useEffect(() => {
    const refresh = () => {
      setNow(Date.now());
      void load();
    };
    const first = setTimeout(refresh, FIRST_REFRESH_AFTER_MS);
    const timer = setInterval(refresh, REFRESH_EVERY_MS);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, []);

  const kind = kindOf(song, live);

  // No song in the page's HTML (Spotify failed while the page was made): an empty frame of the
  // card's size holds its place until the first answer, so the cards after it don't move.
  if (!song && !live) {
    return (
      <div
        aria-hidden
        data-song-card
        className="row-span-2 grid min-w-0 grid-cols-1 grid-rows-subgrid gap-3"
      >
        <span className="h-5" />
        <span className="h-20 rounded-xl surface-tile" />
      </div>
    );
  }
  if (!song) return null;

  let status: ReactNode = text.lastNoTime;
  if (song.playedAt) {
    // The time is relative to now. The script corrects the HTML's time before the first paint, and
    // the browser's own render can differ from it by a minute, so React keeps the text it finds.
    status = formatRich(text.last, {
      time: (
        <time dateTime={song.playedAt} suppressHydrationWarning>
          {ago(song.playedAt, locale, now)}
        </time>
      ),
    });
  } else if (kind === "now") status = text.now;
  else if (kind === "paused") status = text.paused;

  return (
    <section
      aria-label={text.label}
      data-song-card
      className="row-span-2 grid min-w-0 grid-cols-1 grid-rows-subgrid gap-3"
    >
      <h2 className="text-sm text-muted-foreground">
        <span className="flex items-center gap-2">
          {kind === "now" ? <span aria-hidden className="size-2 rounded-full bg-success" /> : null}
          <span>
            {status}
            {song.playedAt && !hydrated ? (
              // oxlint-disable-next-line react/no-danger -- a fixed script we own, never user input
              <script dangerouslySetInnerHTML={{ __html: agoScript(locale) }} />
            ) : null}
          </span>
        </span>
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
            className="relative z-41 size-14 shrink-0 rounded-md bg-muted object-cover"
          />
        ) : (
          <span className="flex size-14 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
            <Music className="size-6" />
          </span>
        )}
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span dir="auto" className="line-clamp-2 font-medium wrap-anywhere">
            {song.title}
          </span>
          <span dir="auto" className="truncate text-sm text-muted-foreground">
            {song.artists} · {song.album}
          </span>
        </span>
        <span className="sr-only">{text.open}</span>
        <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-colors duration-hover group-hover:text-foreground" />
      </a>
    </section>
  );
}
