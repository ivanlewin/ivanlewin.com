import "server-only";

import { argentinaTime, dataSetRows, newestFirst, pick, saysDelivered } from "./markup";
import type { Shipment } from "./shipments";

// OCA's e-Pak tracking web service (developers.oca.com.ar): the history of a shipment by its
// 19-digit number, as a .NET DataSet in XML. It needs no account when the number is given. Each
// row (NewDataSet > Table, oldest first) has NumeroEnvio, Desdcripcion_Estado (sic: the state, with
// " - Suc: <branch>" after it), Descripcion_Motivo ("Sin Motivo" when there is none), SUC
// ("Suc: <branch>") and fecha (Argentina's time with milliseconds, no offset). An unknown number
// gives an empty DataSet. The shapes come from github.com/plhery/universal-parcel-scraper
// (carriers/oca) and the service's live answers.

const API = "https://webservice.oca.com.ar/ePak_tracking/Oep_TrackEPak.asmx/Tracking_Pieza";

/** The proof of delivery, scanned at OCA's plant days after it: not a state of the parcel. */
const PROOF = /^acuse digitalizado/iu;

/** The shipment with this OCA number, or null when OCA has none. */
export async function trackOca(code: string): Promise<Shipment | null> {
  const query = new URLSearchParams({ NroDocumentoCliente: "", CUIT: "", Pieza: code });
  const response = await fetch(`${API}?${query}`, { cache: "no-store" });
  if (!response.ok) throw new Error(`OCA: HTTP ${response.status}`);
  const rows = dataSetRows(await response.text());

  const events = rows
    .map((row) => {
      const state = pick(row, /estado/u)?.replace(/\s+-\s+Suc:.*$/iu, "") ?? null;
      const reason = pick(row, /motivo/u);
      const extra =
        reason &&
        !/sin motivo/iu.test(reason) &&
        !state?.toLowerCase().includes(reason.toLowerCase())
          ? reason
          : null;
      return {
        at: argentinaTime(pick(row, /fecha/u)),
        text: [state, extra].filter(Boolean).join(". "),
        place: pick(row, /^suc/u)?.replace(/^Suc:\s*/iu, "") || null,
      };
    })
    .filter((event) => event.text)
    // The rows come oldest first; reversed, two rows at the same time keep their order.
    .toReversed();
  if (events.length === 0) return null;
  const sorted = newestFirst(events);
  const status = sorted.find((event) => !PROOF.test(event.text))?.text ?? sorted[0]?.text ?? null;
  return {
    courier: "oca",
    code,
    status,
    delivered: saysDelivered(status),
    note: null,
    sender: null,
    events: sorted,
  };
}
