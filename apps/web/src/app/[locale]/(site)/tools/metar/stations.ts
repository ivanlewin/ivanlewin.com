// What the METAR page shows, shared by the server (weather.ts) and the browser (metar-board.tsx).

export const FLIGHT_CATEGORIES = ["VFR", "MVFR", "IFR", "LIFR"] as const;
export type FlightCategory = (typeof FLIGHT_CATEGORIES)[number];

/** A cloud layer. `base` is in feet above the airport. */
export type Cloud = { cover: string; base: number | null; type: string | null };

export type Metar = {
  raw: string;
  /** Unix seconds. */
  observedAt: number;
  category: FlightCategory | null;
  windDir: number | "VRB" | null;
  /** Knots, like the gust. */
  windSpeed: number | null;
  windGust: number | null;
  /** Statute miles, as the API gives it: a number, or a string such as "6+". */
  visibility: number | string | null;
  temp: number | null;
  dewpoint: number | null;
  /** hPa. */
  altimeter: number | null;
  cavok: boolean;
  clouds: Cloud[];
  weather: string | null;
};

export type Taf = {
  raw: string;
  /** Unix seconds, like `validTo`. */
  validFrom: number;
  validTo: number;
};

export type Station = { id: string; name: string | null; metar: Metar | null; taf: Taf | null };
export type Weather = { stations: Station[]; fetchedAt: string };

/** The Buenos Aires airports: what the page shows when the URL names none. */
const BUENOS_AIRES = ["SABE", "SAEZ", "SADF", "SADP", "SADM"];
export const DEFAULT_IDS = BUENOS_AIRES;
export const MAX_STATIONS = 12;

/** Airport groups, one click each. */
export const PRESETS = [
  { label: "Buenos Aires", ids: BUENOS_AIRES },
  { label: "Córdoba", ids: ["SACO"] },
  { label: "Mendoza", ids: ["SAME"] },
  { label: "Rosario", ids: ["SAAR"] },
  { label: "Bariloche", ids: ["SAZS"] },
  { label: "Ushuaia", ids: ["SAWH"] },
];

/** The ICAO codes in free text ("sabe, same"): upper case, no duplicates, at most 12. */
export function parseIds(text: string): string[] {
  const ids = text
    .toUpperCase()
    .split(/[\s,;]+/u)
    .filter((id) => /^[A-Z][A-Z0-9]{3}$/u.test(id));
  return [...new Set(ids)].slice(0, MAX_STATIONS);
}

export function sameIds(a: string[], b: string[]) {
  return a.length === b.length && a.every((id, index) => id === b[index]);
}
