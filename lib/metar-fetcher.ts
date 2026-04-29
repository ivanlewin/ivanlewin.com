export interface MetarEntry {
  icao: string;
  airportName: string;
  datetime: string;
  raw: string;
}

export interface MetarResponse {
  entries: MetarEntry[];
  fetchedAt: string;
}

function getMetarUrl(airportCodes: string[]): string {
  const baseUrl = "https://ssl.smn.gob.ar/mensajes/index.php";
  const url = new URL(baseUrl);
  url.searchParams.set("observacion", "metar");
  url.searchParams.set("operacion", "consultar");
  url.searchParams.set("tipoEstacion", "OACI");
  url.searchParams.set("CODIGO_FIR", "-1");
  url.searchParams.set("CODIGO", airportCodes.join("+"));
  return url.toString();
}

function parseMetarHtml(html: string): MetarEntry[] {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, "text/html");
  const results: MetarEntry[] = [];

  const headerRows = doc.querySelectorAll("tr.headerResult");

  headerRows.forEach((headerRow) => {
    const airportCell = headerRow.querySelector("td");
    if (!airportCell) return;

    const airportName = airportCell.textContent
      ?.replace(/aeropuerto\s*/i, "")
      .trim() ?? "";

    // The result row is the next sibling tr
    const resultRow = headerRow.closest("tbody")?.querySelector("tr.result");
    if (!resultRow) return;

    const cells = resultRow.querySelectorAll("td");
    if (cells.length < 2) return;

    const datetime = cells[0].textContent?.trim() ?? "";

    // The raw METAR text is the text content of the second cell before the hidden input
    const rawCell = cells[1];
    // Clone and remove the hidden input to get clean text
    const cloned = rawCell.cloneNode(true) as HTMLElement;
    cloned.querySelectorAll("input").forEach((el) => el.remove());
    const raw = cloned.textContent?.trim() ?? "";

    // Extract ICAO from the raw string
    const icaoMatch = raw.match(/(?:METAR\s+)?([A-Z]{4})\s+/);
    const icao = icaoMatch ? icaoMatch[1] : "";

    if (raw) {
      results.push({ icao, airportName, datetime, raw });
    }
  });

  return results;
}

export async function fetchMetar(codes: string[]): Promise<MetarResponse> {
  const url = getMetarUrl(codes);
  const response = await fetch(url, {
    headers: {
      Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
      "Accept-Language": "es-AR,es;q=0.9,en;q=0.8",
    },
  });

  if (!response.ok) {
    throw new Error(`SMN returned HTTP ${response.status}`);
  }

  const html = await response.text();
  const entries = parseMetarHtml(html);

  return { entries, fetchedAt: new Date().toISOString() };
}
