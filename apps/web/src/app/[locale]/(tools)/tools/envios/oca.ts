import "server-only";

import { argentinaTime, dataSetRows, newestFirst, pick, saysDelivered } from "./markup";
import type { Shipment } from "./shipments";

// OCA's e-Pak tracking web service (developers.oca.com.ar): the history of a shipment by its
// 19-digit number, as a .NET DataSet in XML. It needs no account when the number is given.

const API = "https://webservice.oca.com.ar/ePak_tracking/Oep_TrackEPak.asmx/Tracking_Pieza";

/** The shipment with this OCA number, or null when OCA has none. */
export async function trackOca(code: string): Promise<Shipment | null> {
  const query = new URLSearchParams({ NroDocumentoCliente: "", CUIT: "", Pieza: code });
  const response = await fetch(`${API}?${query}`, { cache: "no-store" });
  if (!response.ok) throw new Error(`OCA: HTTP ${response.status}`);
  const rows = dataSetRows(await response.text());

  const events = newestFirst(
    rows
      .map((row) => {
        const state = pick(row, /estado/u);
        const reason = pick(row, /motivo/u);
        const extra = reason && !/sin motivo/iu.test(reason) && reason !== state ? reason : null;
        return {
          at: argentinaTime(pick(row, /fecha/u)),
          text: [state, extra].filter(Boolean).join(". "),
          place: pick(row, /^suc|sucursal/u),
        };
      })
      .filter((event) => event.text),
  );
  if (events.length === 0) return null;
  const status = events[0]?.text ?? null;
  return {
    courier: "oca",
    code,
    status,
    delivered: saysDelivered(status),
    note: null,
    sender: null,
    events,
  };
}
