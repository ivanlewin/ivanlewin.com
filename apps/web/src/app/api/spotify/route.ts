import { revalidatePath } from "next/cache";

import { songKey } from "@/utils/song";
import { getSong } from "@/utils/spotify";

/**
 * Seconds that the CDN keeps an answer, so that visitors share one call to Spotify. There is no
 * stale-while-revalidate here: an old answer would hide a song change, and the page's rebuild.
 */
const FRESH_FOR = 5;

/**
 * GET /api/spotify?shown=…: the song that plays now on my Spotify, else the last one, as JSON.
 * `shown` is the key (songKey) of the song in the home page that asks. When the song changed, the
 * home page is made again on its next visit, so a reload does not show the old song first.
 */
export async function GET(request: Request) {
  try {
    const song = await getSong();
    const shown = new URL(request.url).searchParams.get("shown");
    if (shown !== null && shown !== songKey(song)) revalidatePath("/[locale]", "page");
    return Response.json(
      { song },
      {
        headers: {
          "Cache-Control": `public, s-maxage=${FRESH_FOR}`,
        },
      },
    );
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Spotify did not answer" }, { status: 502 });
  }
}
