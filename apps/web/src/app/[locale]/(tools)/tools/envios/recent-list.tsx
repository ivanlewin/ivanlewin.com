import { useMessages } from "@/i18n/client";
import { format } from "@/i18n/format";
import { Button } from "@ivanlewin/ui/button";
import { Check, X } from "@ivanlewin/ui/icons";

import { forgetShipment, useRecentShipments } from "./recent";
import { COURIER_NAMES, type Lookup } from "./shipments";

/** The numbers this browser looked up last, each with the state it had then. */
export function RecentList({ onOpen }: { onOpen: (lookup: Lookup) => void }) {
  const text = useMessages().envios;
  const recent = useRecentShipments();
  if (recent.length === 0) return null;

  return (
    <section className="flex flex-col gap-2">
      <h2 className="text-sm font-medium text-muted-foreground">{text.recent}</h2>
      <ul className="flex flex-col">
        {recent.map((item) => (
          <li key={`${item.courier}-${item.code}`} className="flex items-center gap-1">
            <Button
              variant="ghost"
              className="h-auto min-w-0 flex-1 justify-start py-2 text-start"
              onClick={() => onOpen(item)}
            >
              <span className="flex min-w-0 flex-col">
                <span className="truncate font-mono">{item.code}</span>
                <span className="flex items-center gap-1 truncate text-xs font-normal text-muted-foreground">
                  {item.delivered ? <Check className="size-3" /> : null}
                  {[COURIER_NAMES[item.courier], item.status].filter(Boolean).join(" · ")}
                </span>
              </span>
            </Button>
            <Button
              variant="muted"
              size="icon-sm"
              aria-label={format(text.remove, { code: item.code })}
              onClick={() => forgetShipment(item)}
            >
              <X />
            </Button>
          </li>
        ))}
      </ul>
    </section>
  );
}
