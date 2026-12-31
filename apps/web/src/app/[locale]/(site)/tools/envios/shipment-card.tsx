import { useLocale, useMessages } from "@/i18n/client";
import type { Locale } from "@/i18n/config";
import { format } from "@/i18n/format";
import { ExternalLink } from "@ivanlewin/ui/external-link";
import { Check } from "@ivanlewin/ui/icons";

import { COURIER_NAMES, courierPage, type Shipment } from "./shipments";

/** A time as people in Argentina read it, where the shipments travel: "25 nov 2026, 12:35". */
function formatTime(iso: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale, {
    timeZone: "America/Argentina/Buenos_Aires",
    dateStyle: "medium",
    timeStyle: "short",
  }).format(Date.parse(iso));
}

/** One shipment: its state, then its history, newest first. */
export function ShipmentCard({ shipment }: { shipment: Shipment }) {
  const text = useMessages().envios;
  const locale = useLocale();
  const courier = COURIER_NAMES[shipment.courier];

  return (
    <article className="flex flex-col rounded-xl surface-tile">
      <header className="flex flex-col gap-3 p-5">
        <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
          <div className="flex min-w-0 flex-col gap-0.5">
            <h2 className="font-mono text-lg font-semibold break-all">{shipment.code}</h2>
            <p className="text-sm text-muted-foreground">{courier}</p>
          </div>
          {shipment.status ? (
            <p className="flex items-center gap-1.5 rounded-md border border-border px-2 py-1 text-sm font-medium">
              {shipment.delivered ? <Check className="size-4" aria-label={text.delivered} /> : null}
              {shipment.status}
            </p>
          ) : null}
        </div>
        {shipment.note || shipment.sender ? (
          <div className="flex flex-col gap-1 text-sm text-pretty">
            {shipment.note ? <p>{shipment.note}</p> : null}
            {shipment.sender ? (
              <p className="text-muted-foreground">
                {format(text.sender, { sender: shipment.sender })}
              </p>
            ) : null}
          </div>
        ) : null}
      </header>

      <section className="flex flex-col gap-3 border-t border-border p-5">
        <h3 className="text-sm font-medium text-muted-foreground">{text.history}</h3>
        {shipment.events.length > 0 ? (
          <ol className="flex flex-col">
            {shipment.events.map((event, index) => (
              <li
                // The same text can come twice (two visits), so the time and place tell them apart.
                // oxlint-disable-next-line react/no-array-index-key -- the list never reorders
                key={index}
                className="relative flex flex-col gap-0.5 border-s border-border pb-4 ps-5 last:border-transparent last:pb-0"
              >
                <span
                  aria-hidden
                  className={`absolute top-1.5 -start-[5px] size-2.5 rounded-full border-2 border-background ${index === 0 ? "bg-foreground" : "bg-muted-foreground"}`}
                />
                <p className={`text-sm text-pretty ${index === 0 ? "font-medium" : ""}`}>
                  {event.text}
                </p>
                <p className="text-xs text-muted-foreground">
                  {event.at ? (
                    <time dateTime={event.at} suppressHydrationWarning>
                      {formatTime(event.at, locale)}
                    </time>
                  ) : null}
                  {event.at && event.place ? " · " : null}
                  {event.place}
                </p>
              </li>
            ))}
          </ol>
        ) : (
          <p className="text-sm text-muted-foreground">{text.noEvents}</p>
        )}
      </section>

      <footer className="border-t border-border px-5 py-4 text-sm">
        <ExternalLink href={courierPage(shipment.courier, shipment.code)}>
          {format(text.courierPage, { courier })}
        </ExternalLink>
      </footer>
    </article>
  );
}
