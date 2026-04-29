import { NextRequest, NextResponse } from "next/server";

export interface MetarEntry {
  icao: string;
  airportName: string;
  datetime: string;
  raw: string;
}

function getMetarUrl(airportCodes: string[]): URL {
  const baseUrl = "https://ssl.smn.gob.ar/mensajes/index.php";
  const url = new URL(baseUrl);
  url.searchParams.set("observacion", "metar");
  url.searchParams.set("operacion", "consultar");
  url.searchParams.set("tipoEstacion", "OACI");
  url.searchParams.set("CODIGO_FIR", "-1");
  url.searchParams.set("CODIGO", airportCodes.join("+"));
  return url;
}

function parseMetarHtml(html: string): MetarEntry[] {
  const results: MetarEntry[] = [];

  // Match each airport block: a div containing a table with headerResult + result rows
  const blockRegex =
    /<tr[^>]*class="headerResult"[^>]*>[\s\S]*?<td[^>]*>(.*?)<\/td>[\s\S]*?<tr[^>]*class="result"[^>]*>[\s\S]*?<td[^>]*><b>(.*?)<\/b><\/td>\s*<td[^>]*>(.*?)<input/gi;

  let match: RegExpExecArray | null;
  while ((match = blockRegex.exec(html)) !== null) {
    const airportName = match[1]
      .replace(/aeropuerto\s*/i, "")
      .trim();
    const datetime = match[2].trim();
    // Raw METAR text — strip any remaining HTML tags
    const rawRaw = match[3].replace(/<[^>]+>/g, "").trim();
    // Extract ICAO from the raw string (first 4-letter uppercase word after METAR or just first token)
    const icaoMatch = rawRaw.match(/(?:METAR\s+)?([A-Z]{4})\s+/);
    const icao = icaoMatch ? icaoMatch[1] : "";

    results.push({ icao, airportName, datetime, raw: rawRaw });
  }

  return results;
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const codesParam = searchParams.get("codes");

  if (!codesParam) {
    return NextResponse.json(
      { error: "Missing required query parameter: codes" },
      { status: 400 }
    );
  }

  const codes = codesParam
    .split(",")
    .map((c) => c.trim().toUpperCase())
    .filter(Boolean);

  if (codes.length === 0) {
    return NextResponse.json(
      { error: "No valid airport codes provided" },
      { status: 400 }
    );
  }

  const url = getMetarUrl(codes);

  try {
    const response = await fetch(url.toString(), {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; METAR-Viewer/1.0)",
        Accept: "text/html",
      },
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: `SMN returned HTTP ${response.status}` },
        { status: 502 }
      );
    }

    const html = await response.text();
    const entries = parseMetarHtml(html);

    return NextResponse.json({ entries, fetchedAt: new Date().toISOString() });
  } catch (err) {
    console.error("[metar-api]", err);
    return NextResponse.json(
      { error: "Failed to fetch data from SMN" },
      { status: 502 }
    );
  }
}
