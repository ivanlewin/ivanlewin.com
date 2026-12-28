import type { ReactNode } from "react";

import { useLocale, useMessages } from "@/i18n/client";
import { format } from "@/i18n/format";

import { formatUtc, formatVisibility, formatWind, tafLines } from "./format";
import type { FlightCategory, Station } from "./stations";
import { WindDial } from "./wind-dial";

// The usual colors of the flight categories (metar.css): green, blue, red and magenta.
const CATEGORY_CLASS: Record<FlightCategory, string> = {
  VFR: "text-(--vfr) border-(--vfr)/40",
  MVFR: "text-(--mvfr) border-(--mvfr)/40",
  IFR: "text-(--ifr) border-(--ifr)/40",
  LIFR: "text-(--lifr) border-(--lifr)/40",
};

const CHIP = "rounded-md border border-border px-2 py-0.5 font-mono text-xs";

/** One airport: its latest METAR, decoded, then its TAF. */
export function StationCard({ station }: { station: Station }) {
  const text = useMessages().metar;
  const locale = useLocale();
  const { metar, taf } = station;

  return (
    <article className="flex flex-col rounded-xl surface-tile">
      <header className="flex items-start justify-between gap-4 px-5 pt-5">
        <div className="flex min-w-0 flex-col gap-0.5">
          <h2 className="font-mono text-2xl font-semibold">{station.id}</h2>
          {station.name ? (
            <p className="text-sm text-pretty text-muted-foreground">{station.name}</p>
          ) : null}
        </div>
        {metar?.category ? (
          <abbr
            title={text.categories[metar.category]}
            className={`rounded-md border px-2 py-1 font-mono text-xs font-semibold no-underline ${CATEGORY_CLASS[metar.category]}`}
          >
            {metar.category}
          </abbr>
        ) : null}
      </header>

      {metar ? (
        <div className="flex flex-col gap-4 p-5">
          <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <Stat label={text.wind} icon={<WindDial direction={metar.windDir} />}>
              {formatWind(metar, text)}
            </Stat>
            <Stat label={text.visibility}>
              {metar.cavok ? "CAVOK" : formatVisibility(metar.visibility)}
            </Stat>
            <Stat
              label={text.temperature}
              detail={
                metar.dewpoint === null
                  ? null
                  : format(text.dewpoint, { value: `${metar.dewpoint} °C` })
              }
            >
              {metar.temp === null ? null : `${metar.temp} °C`}
            </Stat>
            <Stat label={text.pressure}>
              {metar.altimeter === null ? null : `${metar.altimeter} hPa`}
            </Stat>
          </dl>
          {metar.weather || metar.clouds.length > 0 ? (
            <ul className="flex flex-wrap gap-1.5">
              {metar.weather ? <li className={CHIP}>{metar.weather}</li> : null}
              {metar.clouds.map((cloud) => (
                <li key={`${cloud.cover}-${cloud.base}`} className={CHIP}>
                  {cloud.cover}
                  {cloud.base === null ? "" : ` ${cloud.base} ft`}
                  {cloud.type ?? ""}
                </li>
              ))}
            </ul>
          ) : null}
          <div className="flex flex-col gap-1">
            <p className="font-mono text-sm break-words">{metar.raw}</p>
            <p className="text-xs text-muted-foreground">
              <time suppressHydrationWarning>
                {format(text.observed, { time: formatUtc(metar.observedAt, locale) })}
              </time>
            </p>
          </div>
        </div>
      ) : (
        <p className="p-5 text-sm text-muted-foreground">{text.noReport}</p>
      )}

      {taf ? (
        <section className="flex flex-col gap-2 border-t border-border p-5">
          <h3 className="text-sm font-medium text-muted-foreground">{text.forecast}</h3>
          <p className="flex flex-col font-mono text-sm">
            {tafLines(taf.raw).map((line, index) => (
              <span key={line} className={index === 0 ? "" : "ps-4"}>
                {line}
              </span>
            ))}
          </p>
          <p className="text-xs text-muted-foreground" suppressHydrationWarning>
            {format(text.valid, {
              from: formatUtc(taf.validFrom, locale),
              to: formatUtc(taf.validTo, locale),
            })}
          </p>
        </section>
      ) : null}
    </article>
  );
}

function Stat({
  label,
  icon,
  detail,
  children,
}: {
  label: string;
  icon?: ReactNode;
  detail?: string | null;
  children: ReactNode;
}) {
  return (
    <div className="flex items-center gap-2.5">
      {icon}
      <div className="flex flex-col gap-0.5">
        <dt className="text-xs text-muted-foreground">{label}</dt>
        <dd className="font-medium tabular-nums">{children ?? "—"}</dd>
        {detail ? <dd className="text-xs text-muted-foreground">{detail}</dd> : null}
      </div>
    </div>
  );
}
