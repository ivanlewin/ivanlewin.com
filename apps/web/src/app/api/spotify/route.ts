import { getSong } from "@/utils/spotify";

/** GET /api/spotify: the song that plays now on my Spotify, else the last one, as JSON. */
export async function GET() {
  try {
    // No copy anywhere: a cached answer could be an older song than the page shows.
    return Response.json({ song: await getSong() }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Spotify did not answer" }, { status: 502 });
  }
}
