import { useMessages } from "@/i18n/client";
import { format } from "@/i18n/format";
import { Button } from "@ivanlewin/ui/button";
import { RefreshCw } from "@ivanlewin/ui/icons";

import { ShipmentCard } from "./shipment-card";
import { COURIER_NAMES, type Lookup, type Shipment } from "./shipments";

/** The state of the latest lookup. While it loads, a refresh keeps the shipment it had. */
export type Result =
  | { state: "idle" }
  | { state: "loading"; lookup: Lookup; shipment: Shipment | null }
  | { state: "ready"; lookup: Lookup; shipment: Shipment }
  | { state: "not-found" | "error"; lookup: Lookup };

/** What the latest lookup found: a line about it, a refresh button, and the shipment. */
export function ResultPanel({
  result,
  onRefresh,
}: {
  result: Result;
  onRefresh: (lookup: Lookup) => void;
}) {
  const text = useMessages().envios;
  if (result.state === "idle") return null;

  const loading = result.state === "loading";
  const shipment = result.state === "ready" || loading ? result.shipment : null;
  const courier = COURIER_NAMES[result.lookup.courier];

  return (
    <div className="flex flex-col gap-3">
      <div className="flex min-h-8 items-center justify-between gap-4 text-sm text-muted-foreground">
        <p aria-live="polite">
          {loading ? format(text.loading, { courier }) : null}
          {result.state === "not-found" ? format(text.notFound, { courier }) : null}
          {result.state === "error" ? (
            <span className="text-destructive">{format(text.error, { courier })}</span>
          ) : null}
        </p>
        <Button
          variant="muted"
          size="sm"
          onClick={() => onRefresh(result.lookup)}
          disabled={loading}
        >
          <RefreshCw className={loading ? "motion-safe:animate-spin" : ""} />
          {text.refresh}
        </Button>
      </div>
      {shipment ? (
        <div aria-busy={loading} className="transition-opacity duration-fast aria-busy:opacity-60">
          <ShipmentCard shipment={shipment} />
        </div>
      ) : null}
    </div>
  );
}
