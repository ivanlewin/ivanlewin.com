"use client";

import { parseMetar, decodeWeather, type ParsedMetar } from "@/lib/metar-parser";
import type { MetarEntry } from "@/app/api/metar/route";
import { cn } from "@/lib/utils";

interface MetarCardProps {
  entry: MetarEntry;
}

const FLIGHT_CATEGORY_STYLES: Record<ParsedMetar["flightCategory"], string> = {
  VFR: "text-[oklch(0.65_0.18_160)] border-[oklch(0.65_0.18_160)]/40 bg-[oklch(0.65_0.18_160)]/10",
  MVFR: "text-[oklch(0.62_0.18_220)] border-[oklch(0.62_0.18_220)]/40 bg-[oklch(0.62_0.18_220)]/10",
  IFR: "text-[oklch(0.78_0.18_85)] border-[oklch(0.78_0.18_85)]/40 bg-[oklch(0.78_0.18_85)]/10",
  LIFR: "text-[oklch(0.6_0.22_25)] border-[oklch(0.6_0.22_25)]/40 bg-[oklch(0.6_0.22_25)]/10",
  UNKNOWN: "text-muted-foreground border-border bg-muted/30",
};

function WindDial({ dir }: { dir: number | "VRB" | null }) {
  if (dir === null || dir === "VRB") return null;
  // SVG compass needle
  const angle = dir;
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" aria-label={`Wind from ${dir}°`}>
      <circle
        cx="16"
        cy="16"
        r="14"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.2"
        strokeWidth="1"
      />
      {/* Compass marks */}
      {[0, 90, 180, 270].map((a) => (
        <line
          key={a}
          x1="16"
          y1="4"
          x2="16"
          y2="6"
          stroke="currentColor"
          strokeOpacity="0.4"
          strokeWidth="1.5"
          transform={`rotate(${a} 16 16)`}
        />
      ))}
      {/* Wind arrow pointing FROM direction (tail) */}
      <g transform={`rotate(${angle} 16 16)`}>
        <line
          x1="16"
          y1="6"
          x2="16"
          y2="26"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <polygon points="16,4 13,11 19,11" fill="currentColor" />
      </g>
    </svg>
  );
}

function StatItem({ label, value, sub }: { label: string; value: React.ReactNode; sub?: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono">
        {label}
      </span>
      <span className="text-sm font-semibold text-foreground leading-tight">{value}</span>
      {sub && <span className="text-[11px] text-muted-foreground">{sub}</span>}
    </div>
  );
}

function CloudBadge({ cover, base, type }: { cover: string; base: number | null; type?: string }) {
  const colorMap: Record<string, string> = {
    FEW: "text-[oklch(0.65_0.18_160)] bg-[oklch(0.65_0.18_160)]/10",
    SCT: "text-[oklch(0.62_0.18_220)] bg-[oklch(0.62_0.18_220)]/10",
    BKN: "text-[oklch(0.78_0.18_85)] bg-[oklch(0.78_0.18_85)]/10",
    OVC: "text-[oklch(0.6_0.22_25)] bg-[oklch(0.6_0.22_25)]/10",
    NSC: "text-muted-foreground bg-muted/30",
    NCD: "text-muted-foreground bg-muted/30",
    SKC: "text-[oklch(0.65_0.18_160)] bg-[oklch(0.65_0.18_160)]/10",
    CLR: "text-[oklch(0.65_0.18_160)] bg-[oklch(0.65_0.18_160)]/10",
  };

  const ftLabel = base !== null ? `${(base * 100).toLocaleString()} ft` : "";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded px-2 py-0.5 text-xs font-mono font-medium",
        colorMap[cover] ?? "text-muted-foreground bg-muted/30",
      )}
    >
      {cover}
      {base !== null && <span className="opacity-70">{ftLabel}</span>}
      {type && <span className="font-bold">{type}</span>}
    </span>
  );
}

export function MetarCard({ entry }: MetarCardProps) {
  const parsed = parseMetar(entry.raw);
  const catStyle = FLIGHT_CATEGORY_STYLES[parsed.flightCategory];

  const windDirLabel =
    parsed.windDir === null
      ? "—"
      : parsed.windDir === "VRB"
        ? "Variable"
        : `${String(parsed.windDir).padStart(3, "0")}°`;

  const windSpeedLabel =
    parsed.windSpeedKt !== null
      ? `${parsed.windSpeedKt} kt${parsed.windGustKt ? ` G${parsed.windGustKt}` : ""}`
      : "—";

  const visLabel = parsed.cavok
    ? "CAVOK"
    : parsed.visibilityM === null
      ? "—"
      : parsed.visibilityM >= 9999
        ? "10 km+"
        : `${parsed.visibilityM} m`;

  const tempLabel = parsed.tempC !== null ? `${parsed.tempC}°C` : "—";
  const dewpLabel = parsed.dewpointC !== null ? `${parsed.dewpointC}°C` : "—";
  const qnhLabel = parsed.qnhHpa !== null ? `${parsed.qnhHpa} hPa` : "—";

  const timeLabel =
    parsed.day && parsed.hour !== null
      ? `${String(parsed.day).padStart(2, "0")} / ${String(parsed.hour).padStart(2, "0")}:${String(parsed.minute).padStart(2, "0")} Z`
      : entry.datetime;

  return (
    <article className="rounded-xl border border-border bg-card overflow-hidden flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <div className="flex items-center gap-3">
          <span className="font-mono text-2xl font-bold text-foreground tracking-tight">
            {parsed.icao || entry.icao}
          </span>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-foreground leading-tight text-pretty">
              {entry.airportName}
            </span>
            <span className="text-[11px] text-muted-foreground font-mono">{timeLabel}</span>
          </div>
        </div>
        <span
          className={cn(
            "rounded border px-2.5 py-1 text-xs font-mono font-bold tracking-widest",
            catStyle,
          )}
        >
          {parsed.flightCategory}
        </span>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 px-4 py-4 border-b border-border">
        {/* Wind */}
        <div className="flex items-center gap-2">
          <div className={cn("shrink-0", parsed.windDir === null ? "opacity-30" : "text-primary")}>
            <WindDial dir={parsed.windDir} />
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono">
              Wind
            </span>
            <span className="text-sm font-semibold text-foreground leading-tight">
              {windDirLabel}
            </span>
            <span className="text-[11px] text-muted-foreground">{windSpeedLabel}</span>
            {parsed.windVariableFrom !== undefined && (
              <span className="text-[11px] text-muted-foreground">
                {parsed.windVariableFrom}°–{parsed.windVariableTo}°
              </span>
            )}
          </div>
        </div>

        <StatItem label="Visibility" value={visLabel} />
        <StatItem label="Temperature" value={tempLabel} sub={`Dew ${dewpLabel}`} />
        <StatItem label="QNH" value={qnhLabel} />
      </div>

      {/* Clouds & weather */}
      {(parsed.clouds.length > 0 || parsed.weather.length > 0 || parsed.cavok) && (
        <div className="px-4 py-3 border-b border-border flex flex-wrap gap-2 items-center">
          {parsed.cavok && (
            <span className="inline-flex items-center rounded border border-[oklch(0.65_0.18_160)]/40 bg-[oklch(0.65_0.18_160)]/10 text-[oklch(0.65_0.18_160)] px-2.5 py-0.5 text-xs font-mono font-bold tracking-widest">
              CAVOK
            </span>
          )}
          {parsed.clouds.map((layer, i) => (
            <CloudBadge key={i} cover={layer.cover} base={layer.baseHundredFt} type={layer.type} />
          ))}
          {parsed.weather.map((wx, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-1 rounded border border-[oklch(0.78_0.18_85)]/40 bg-[oklch(0.78_0.18_85)]/10 text-[oklch(0.78_0.18_85)] px-2 py-0.5 text-xs font-mono font-medium"
              title={decodeWeather(wx)}
            >
              {wx}
            </span>
          ))}
          {parsed.trend && (
            <span className="text-xs text-muted-foreground font-mono ml-auto">{parsed.trend}</span>
          )}
        </div>
      )}

      {/* Raw METAR */}
      <div className="px-4 py-3">
        <p className="font-mono text-xs text-muted-foreground leading-relaxed break-all select-all">
          {entry.raw}
        </p>
      </div>
    </article>
  );
}
