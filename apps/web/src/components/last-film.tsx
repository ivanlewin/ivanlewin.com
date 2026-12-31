import { unstable_rethrow } from "next/navigation";

import type { Locale } from "@/i18n/config";
import { format } from "@/i18n/format";
import type { Messages } from "@/i18n/messages";
import { getLastFilm } from "@/utils/letterboxd";
import { ArrowUpRight, Film, Heart } from "@ivanlewin/ui/icons";

/** "★★★★½" for 4.5. */
function stars(rating: number): string {
  return "★".repeat(Math.floor(rating)) + (rating % 1 ? "½" : "");
}

/** "December 20", with the year only when it is not this year. */
function day(date: string, locale: Locale): string {
  const watched = new Date(`${date}T00:00:00Z`);
  const thisYear = watched.getUTCFullYear() === new Date().getUTCFullYear();
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    year: thisYear ? undefined : "numeric",
    timeZone: "UTC",
  }).format(watched);
}

/**
 * The last film I watched, from my Letterboxd diary, in the page's HTML. It looks like the Spotify
 * song (now-playing.tsx). When Letterboxd has no film or does not answer, the section does not show.
 */
export async function LastFilm({
  locale,
  text,
}: {
  locale: Locale;
  text: Messages["home"]["film"];
}) {
  const film = await getLastFilm().catch((error: unknown) => {
    unstable_rethrow(error);
    console.error(error);
    return null;
  });
  if (!film) return null;

  const date = day(film.watched, locale);
  return (
    <section
      aria-label={text.label}
      className="row-span-2 grid min-w-0 grid-cols-1 grid-rows-subgrid gap-3"
    >
      <h2 className="text-sm text-muted-foreground">
        {format(film.rewatch ? text.rewatched : text.watched, { date })}
      </h2>
      <a
        href={film.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-4 rounded-xl p-3 pe-5 surface-tile transition-colors duration-hover hover:bg-muted focus-ring"
      >
        {film.poster ? (
          // oxlint-disable-next-line nextjs/no-img-element -- a small poster from Letterboxd's CDN, already at the size it shows
          <img
            src={film.poster}
            alt=""
            width={37}
            height={56}
            className="relative z-41 h-14 w-[2.33rem] shrink-0 rounded-sm bg-muted object-cover"
          />
        ) : (
          <span className="flex h-14 w-[2.33rem] shrink-0 items-center justify-center rounded-sm bg-muted text-muted-foreground">
            <Film className="size-5" />
          </span>
        )}
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span dir="auto" className="line-clamp-2 font-medium wrap-anywhere">
            {film.title}
          </span>
          <span className="flex flex-wrap items-center gap-x-1.5 text-sm text-muted-foreground">
            {film.year}
            {film.rating === null ? null : (
              <>
                <span aria-hidden>·</span>
                <span aria-hidden className="tracking-tight">
                  {stars(film.rating)}
                </span>
                <span className="sr-only">
                  {format(text.rated, { rating: String(film.rating) })}
                </span>
              </>
            )}
            {film.liked ? (
              <>
                <Heart aria-hidden className="size-3.5 fill-current" />
                <span className="sr-only">{text.liked}</span>
              </>
            ) : null}
          </span>
        </span>
        <span className="sr-only">{text.open}</span>
        <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-colors duration-hover group-hover:text-foreground" />
      </a>
    </section>
  );
}
