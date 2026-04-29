export interface ParsedMetar {
  raw: string;
  icao: string;
  // Time
  day: number;
  hour: number;
  minute: number;
  // Wind
  windDir: number | "VRB" | null;
  windSpeedKt: number | null;
  windGustKt: number | null;
  windVariableFrom?: number;
  windVariableTo?: number;
  // Visibility
  visibilityM: number | null; // in meters; 9999 = 10km+
  cavok: boolean;
  // Weather phenomena
  weather: string[];
  // Clouds
  clouds: CloudLayer[];
  // Temperature
  tempC: number | null;
  dewpointC: number | null;
  // Pressure
  qnhHpa: number | null;
  // Trends
  trend: string | null;
  // Remarks
  remarks: string | null;
  // Flight category derived
  flightCategory: "VFR" | "MVFR" | "IFR" | "LIFR" | "UNKNOWN";
}

export interface CloudLayer {
  cover: "FEW" | "SCT" | "BKN" | "OVC" | "NSC" | "NCD" | "SKC" | "CLR";
  baseHundredFt: number | null;
  type?: "CB" | "TCU";
}

const WEATHER_CODES: Record<string, string> = {
  // Intensity
  "+": "Heavy",
  "-": "Light",
  VC: "In vicinity",
  // Descriptor
  MI: "Shallow",
  PR: "Partial",
  BC: "Patches",
  DR: "Low drifting",
  BL: "Blowing",
  SH: "Showers",
  TS: "Thunderstorm",
  FZ: "Freezing",
  // Precipitation
  RA: "Rain",
  DZ: "Drizzle",
  SN: "Snow",
  SG: "Snow grains",
  IC: "Ice crystals",
  PL: "Ice pellets",
  GR: "Hail",
  GS: "Small hail",
  UP: "Unknown precip",
  // Obscuration
  BR: "Mist",
  FG: "Fog",
  FU: "Smoke",
  VA: "Volcanic ash",
  DU: "Dust",
  SA: "Sand",
  HZ: "Haze",
  PY: "Spray",
  // Other
  PO: "Dust/sand whirls",
  SQ: "Squalls",
  FC: "Funnel cloud",
  SS: "Sandstorm",
  DS: "Dust storm",
};

export function decodeWeather(code: string): string {
  let result = code;
  // Try to build a human-readable description
  for (const [key, val] of Object.entries(WEATHER_CODES)) {
    result = result.replace(key, val + " ");
  }
  return result.trim() || code;
}

export function parseMetar(raw: string): ParsedMetar {
  const tokens = raw
    .replace(/=\s*$/, "")
    .trim()
    .split(/\s+/);
  let idx = 0;

  const result: ParsedMetar = {
    raw,
    icao: "",
    day: 0,
    hour: 0,
    minute: 0,
    windDir: null,
    windSpeedKt: null,
    windGustKt: null,
    visibilityM: null,
    cavok: false,
    weather: [],
    clouds: [],
    tempC: null,
    dewpointC: null,
    qnhHpa: null,
    trend: null,
    remarks: null,
    flightCategory: "UNKNOWN",
  };

  // Skip METAR keyword
  if (tokens[idx] === "METAR" || tokens[idx] === "SPECI") idx++;

  // ICAO
  if (tokens[idx] && /^[A-Z]{4}$/.test(tokens[idx])) {
    result.icao = tokens[idx++];
  }

  // Datetime: DDHHmmZ
  const dateMatch = tokens[idx]?.match(/^(\d{2})(\d{2})(\d{2})Z$/);
  if (dateMatch) {
    result.day = parseInt(dateMatch[1]);
    result.hour = parseInt(dateMatch[2]);
    result.minute = parseInt(dateMatch[3]);
    idx++;
  }

  // AUTO / COR
  if (tokens[idx] === "AUTO" || tokens[idx] === "COR") idx++;

  // Wind: dddssKT or dddssGggKT or VRBssKT
  const windMatch = tokens[idx]?.match(
    /^(VRB|\d{3})(\d{2,3})(?:G(\d{2,3}))?KT$/
  );
  if (windMatch) {
    result.windDir =
      windMatch[1] === "VRB" ? "VRB" : parseInt(windMatch[1]);
    result.windSpeedKt = parseInt(windMatch[2]);
    if (windMatch[3]) result.windGustKt = parseInt(windMatch[3]);
    idx++;
  }

  // Wind variable sector: dddVddd
  const windVarMatch = tokens[idx]?.match(/^(\d{3})V(\d{3})$/);
  if (windVarMatch) {
    result.windVariableFrom = parseInt(windVarMatch[1]);
    result.windVariableTo = parseInt(windVarMatch[2]);
    idx++;
  }

  // CAVOK
  if (tokens[idx] === "CAVOK") {
    result.cavok = true;
    result.visibilityM = 9999;
    idx++;
  } else {
    // Visibility in meters (4-digit) or VVVVVSM
    const visMatch = tokens[idx]?.match(/^(\d{4})$/);
    if (visMatch) {
      result.visibilityM = parseInt(visMatch[1]);
      idx++;
    }

    // Min directional visibility (ignore for now)
    if (tokens[idx]?.match(/^\d{4}[NESW]{1,2}$/)) idx++;

    // RVR groups (R28L/0600U) — skip
    while (tokens[idx]?.match(/^R\d+[LCR]?\//)) idx++;

    // Weather phenomena
    const wxRegex =
      /^(\+|-|VC)?(MI|PR|BC|DR|BL|SH|TS|FZ)?(DZ|RA|SN|SG|IC|PL|GR|GS|UP|BR|FG|FU|VA|DU|SA|HZ|PY|PO|SQ|FC|SS|DS)+$/;
    while (tokens[idx] && wxRegex.test(tokens[idx])) {
      result.weather.push(tokens[idx++]);
    }

    // Cloud layers
    const cloudRegex =
      /^(FEW|SCT|BKN|OVC|NSC|NCD|SKC|CLR)(\d{3})?(CB|TCU)?$/;
    while (tokens[idx] && cloudRegex.test(tokens[idx])) {
      const cm = tokens[idx].match(cloudRegex)!;
      result.clouds.push({
        cover: cm[1] as CloudLayer["cover"],
        baseHundredFt: cm[2] ? parseInt(cm[2]) : null,
        type: cm[3] as CloudLayer["type"] | undefined,
      });
      idx++;
    }

    // Vertical visibility VVddd
    if (tokens[idx]?.match(/^VV\d{3}$/)) idx++;
  }

  // Temp/dewpoint: TT/TT or M TT/M TT
  const tdMatch = tokens[idx]?.match(/^(M?\d+)\/(M?\d+)$/);
  if (tdMatch) {
    result.tempC = parseTempToken(tdMatch[1]);
    result.dewpointC = parseTempToken(tdMatch[2]);
    idx++;
  }

  // QNH: Qdddd or Adddd
  const qMatch = tokens[idx]?.match(/^Q(\d{4})$/);
  if (qMatch) {
    result.qnhHpa = parseInt(qMatch[1]);
    idx++;
  }

  // Trend / remarks — collect rest
  const remaining = tokens.slice(idx).join(" ");
  const trendMatch = remaining.match(/(NOSIG|TEMPO|BECMG|PROB\d{2})/);
  if (trendMatch) {
    result.trend = remaining.substring(remaining.indexOf(trendMatch[0])).trim();
  }

  const rmkMatch = remaining.match(/RMK\s+(.+)/);
  if (rmkMatch) result.remarks = rmkMatch[1].trim();

  result.flightCategory = deriveFlightCategory(result);

  return result;
}

function parseTempToken(t: string): number {
  if (t.startsWith("M")) return -parseInt(t.slice(1));
  return parseInt(t);
}

function deriveFlightCategory(m: ParsedMetar): ParsedMetar["flightCategory"] {
  const vis = m.cavok ? 9999 : m.visibilityM;
  let ceiling: number | null = null;

  for (const layer of m.clouds) {
    if (
      (layer.cover === "BKN" || layer.cover === "OVC") &&
      layer.baseHundredFt !== null
    ) {
      if (ceiling === null || layer.baseHundredFt < ceiling) {
        ceiling = layer.baseHundredFt;
      }
    }
  }

  if (m.cavok) return "VFR";

  const ceilFt = ceiling !== null ? ceiling * 100 : Infinity;
  const visSm = vis !== null ? vis / 1609.34 : Infinity;

  if (ceilFt < 500 || visSm < 1) return "LIFR";
  if (ceilFt < 1000 || visSm < 3) return "IFR";
  if (ceilFt < 3000 || visSm < 5) return "MVFR";
  return "VFR";
}
