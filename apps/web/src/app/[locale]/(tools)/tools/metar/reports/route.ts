import { parseIds } from "../stations";
import { FRESH_FOR, getWeather } from "../weather";

/** GET metar.ivanlewin.com/reports?ids=SABE,SAME: the reports as JSON, for the page's refreshes and searches. */
export async function GET(request: Request) {
  const ids = parseIds(new URL(request.url).searchParams.get("ids") ?? "");
  if (ids.length === 0) return Response.json({ error: "No valid ICAO codes" }, { status: 400 });
  try {
    return Response.json(await getWeather(ids), {
      headers: {
        "Cache-Control": `public, s-maxage=${FRESH_FOR}, stale-while-revalidate=${FRESH_FOR * 5}`,
      },
    });
  } catch {
    return Response.json({ error: "aviationweather.gov did not answer" }, { status: 502 });
  }
}
