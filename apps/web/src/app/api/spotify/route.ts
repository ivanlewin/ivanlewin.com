import { getSong } from "@/utils/spotify";

/**
 * Seconds that the CDN keeps an answer, so that visitors share one call to Spotify. It can serve
 * the answer for as long again while it asks for a new one, so an answer is at most 30 s old.
 */
const FRESH_FOR = 15;

/** GET /api/spotify: the song that plays now on my Spotify, else the last one, as JSON. */
export async function GET() {
  try {
    return Response.json(
      { song: await getSong() },
      {
        headers: {
          "Cache-Control": `public, s-maxage=${FRESH_FOR}, stale-while-revalidate=${FRESH_FOR}`,
        },
      },
    );
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Spotify did not answer" }, { status: 502 });
  }
}
