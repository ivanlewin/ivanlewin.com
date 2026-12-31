import "server-only";

// My last film on Letterboxd. Letterboxd has no public API, but each profile has an RSS feed of its
// latest diary entries, newest first. The feed is kept for a minute, as long as the home page, so
// a film I log shows on the next rebuild of the page.

const FEED = "https://letterboxd.com/ivanlewin/rss/";
const KEEP_FOR_SECONDS = 60;

/** The film that the home page shows. */
export type Film = {
  title: string;
  year: string | null;
  /** The day I watched it, as YYYY-MM-DD. */
  watched: string;
  /** My rating, from 0.5 to 5, or null when I did not rate it. */
  rating: number | null;
  liked: boolean;
  rewatch: boolean;
  /** The film's page on Letterboxd, not my diary entry. */
  url: string;
  poster: string | null;
};

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };

function decode(text: string): string {
  return text.replaceAll(/&(#x?[\da-f]+|\w+);/giu, (match, code: string) => {
    if (code.startsWith("#x") || code.startsWith("#X"))
      return String.fromCodePoint(Number.parseInt(code.slice(2), 16));
    if (code.startsWith("#")) return String.fromCodePoint(Number(code.slice(1)));
    return ENTITIES[code] ?? match;
  });
}

/** The text of the first `<tag>` in `xml`, or null. */
function field(xml: string, tag: string): string | null {
  const match = new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`, "u").exec(xml);
  return match?.[1] === undefined ? null : decode(match[1].trim());
}

/**
 * The film's own page, from the link of my diary entry: "letterboxd.com/ivanlewin/film/<slug>/"
 * (with "<n>/" after it for a rewatch) becomes "letterboxd.com/film/<slug>/".
 */
function filmPage(entry: string): string {
  const slug = /letterboxd\.com\/[^/]+\/film\/([^/]+)/u.exec(entry)?.[1];
  return slug ? `https://letterboxd.com/film/${slug}/` : entry;
}

/** The newest film in my diary, or null when the feed has none. Lists in the feed are skipped. */
export async function getLastFilm(): Promise<Film | null> {
  const response = await fetch(FEED, { next: { revalidate: KEEP_FOR_SECONDS } });
  if (!response.ok) throw new Error(`Letterboxd feed: HTTP ${response.status}`);
  const xml = await response.text();
  for (const [, item = ""] of xml.matchAll(/<item>([\s\S]*?)<\/item>/gu)) {
    const title = field(item, "letterboxd:filmTitle");
    const watched = field(item, "letterboxd:watchedDate");
    const url = field(item, "link");
    if (!title || !watched || !url) continue;
    const rating = field(item, "letterboxd:memberRating");
    // The poster in the feed is 600 × 900; the card shows it about 40 px wide.
    const poster = /<img src="([^"]+)"/u
      .exec(item)?.[1]
      ?.replace(/-0-\d+-0-\d+-crop/u, "-0-150-0-225-crop");
    return {
      title,
      year: field(item, "letterboxd:filmYear"),
      watched,
      rating: rating ? Number(rating) : null,
      liked: field(item, "letterboxd:memberLike") === "Yes",
      rewatch: field(item, "letterboxd:rewatch") === "Yes",
      url: filmPage(url),
      poster: poster ? decode(poster) : null,
    };
  }
  return null;
}
