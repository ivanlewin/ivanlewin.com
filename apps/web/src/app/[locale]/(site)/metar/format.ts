import type { Locale } from "@/i18n/config";

import type { Metar } from "./stations";

// Labels for the values in a report. The API gives knots, statute miles, feet, °C and hPa.

const KM_PER_MILE = 1.609_344;

export function formatWind(metar: Metar, words: { calm: string; variable: string }) {
  const { windDir, windSpeed, windGust } = metar;
  if (windSpeed === null) return null;
  if (windSpeed === 0) return words.calm;
  const direction =
    windDir === "VRB" ? words.variable : `${String(windDir ?? 0).padStart(3, "0")}°`;
  return `${direction} ${windSpeed}${windGust === null ? "" : `G${windGust}`} kt`;
}

/** Statute miles to metric, as METARs outside the US report it: "6+" is 10 km or more. */
export function formatVisibility(visibility: Metar["visibility"]) {
  if (visibility === null) return null;
  const more = typeof visibility === "string" && visibility.endsWith("+");
  const miles = typeof visibility === "number" ? visibility : Number(visibility.replace("+", ""));
  if (Number.isNaN(miles)) return String(visibility);
  const km = miles * KM_PER_MILE;
  if (more) return `${Math.round(km)}+ km`;
  return km >= 5 ? `${Math.round(km)} km` : `${Math.round(km * 10) * 100} m`;
}

/** A time in UTC, as pilots read it: "Dec 28, 00:00 UTC". */
export function formatUtc(seconds: number, locale: Locale) {
  const text = new Intl.DateTimeFormat(locale, {
    timeZone: "UTC",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(seconds * 1000);
  return `${text} UTC`;
}

/** A raw TAF with one line per change group (BECMG, TEMPO, FM…, PROB30 TEMPO…). */
export function tafLines(raw: string) {
  return raw.split(/\s+(?=(?:BECMG|FM\d{6}|PROB\d{2}|(?<!PROB\d{2}\s)TEMPO)\b)/u);
}
