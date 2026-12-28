import "server-only";

import {
  FLIGHT_CATEGORIES,
  type Cloud,
  type FlightCategory,
  type Metar,
  type Station,
  type Taf,
  type Weather,
} from "./stations";

// The reports come from aviationweather.gov, from the same JSON endpoints as its own METAR page
// (/data/metar). They have no CORS header, so the browser asks this server (reports/route.ts).

const API = "https://aviationweather.gov/api/site";
/** Seconds a report stays in the cache. The API itself caches for 60. */
export const FRESH_FOR = 120;

type ApiCloud = { cover: string; base: number | null; type?: string | null };
type ApiMetar = {
  icaoId: string;
  name?: string;
  rawOb: string;
  obsTime: number;
  fltCat?: string;
  wdir?: number | string;
  wspd?: number;
  wgst?: number;
  visib?: number | string;
  temp?: number;
  dewp?: number;
  altim?: number;
  cover?: string;
  clouds?: ApiCloud[];
  wxString?: string | null;
};
type ApiTaf = {
  icaoId: string;
  name?: string;
  rawTAF: string;
  validTimeFrom: number;
  validTimeTo: number;
  mostRecent?: number;
};

async function get<T>(path: "metar" | "taf", ids: string[], extra: Record<string, string> = {}) {
  const query = new URLSearchParams({ ids: ids.join(","), format: "json", ...extra });
  const response = await fetch(`${API}/${path}?${query}`, { next: { revalidate: FRESH_FOR } });
  // 204: none of the codes has a report.
  if (response.status === 204) return [];
  if (!response.ok) throw new Error(`aviationweather.gov ${path}: HTTP ${response.status}`);
  return (await response.json()) as T[];
}

function category(value: string | undefined): FlightCategory | null {
  return FLIGHT_CATEGORIES.find((item) => item === value) ?? null;
}

function toMetar(api: ApiMetar): Metar {
  return {
    raw: api.rawOb,
    observedAt: api.obsTime,
    category: category(api.fltCat),
    windDir: api.wdir === "VRB" ? "VRB" : typeof api.wdir === "number" ? api.wdir : null,
    windSpeed: api.wspd ?? null,
    windGust: api.wgst ?? null,
    visibility: api.visib ?? null,
    temp: api.temp ?? null,
    dewpoint: api.dewp ?? null,
    altimeter: api.altim ?? null,
    cavok: api.cover === "CAVOK",
    clouds: (api.clouds ?? []).map((cloud): Cloud => ({
      cover: cloud.cover,
      base: cloud.base,
      type: cloud.type ?? null,
    })),
    weather: api.wxString ?? null,
  };
}

function toTaf(api: ApiTaf): Taf {
  return { raw: api.rawTAF, validFrom: api.validTimeFrom, validTo: api.validTimeTo };
}

/** The latest METAR and TAF of each airport, in the order of `ids`. */
export async function getWeather(ids: string[]): Promise<Weather> {
  const [metars, tafs] = await Promise.all([
    get<ApiMetar>("metar", ids, { hours: "0" }),
    get<ApiTaf>("taf", ids),
  ]);
  const stations = ids.map((id): Station => {
    const metar = metars.find((item) => item.icaoId === id);
    const taf =
      tafs.find((item) => item.icaoId === id && item.mostRecent === 1) ??
      tafs.find((item) => item.icaoId === id);
    // The METAR's name ends in the region and country ("…Newbery Arpt, C, AR").
    const name = taf?.name ?? metar?.name?.split(",")[0] ?? null;
    return { id, name, metar: metar ? toMetar(metar) : null, taf: taf ? toTaf(taf) : null };
  });
  return { stations, fetchedAt: new Date().toISOString() };
}
