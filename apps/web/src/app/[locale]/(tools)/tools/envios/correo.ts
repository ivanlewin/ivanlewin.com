import "server-only";

import { argentinaTime, htmlTables, newestFirst, pick, saysDelivered } from "./markup";
import type { CorreoKind, Shipment } from "./shipments";

// Correo Argentino's tracking forms (correoargentino.com.ar/formularios/...) all post to one
// endpoint, with an `action` for each kind of shipment. It answers with an HTML fragment: a table
// of events, or an alert when it has none. No captcha guards the tracking actions.

const API = "https://www.correoargentino.com.ar/sites/all/modules/custom/ca_forms/api/wsFacade.php";

// The products of each national form, as its menu lists them. A code such as CP123456789AR is a
// product (CP), a number (9 digits) and a country (AR). Some products are in more than one form.
// ondnc: origen nacional, destino nacional. ondnp: the same, Plus. ondi: origen nacional, destino
// internacional.
const NATIONAL: [action: string, products: string[]][] = [
  [
    "ondnc",
    "CC CD CL CM CO CP DE DI EC EE EO EP GC GD GE GF GO GR GS HC HD HE HO HU HX IN IS JP LC LS ND MD ME MC MS MU MX OL PC PP RD RE RP RR SD SL SP SR ST TC TD TL UP".split(
      " ",
    ),
  ],
  ["ondnp", ["CU", "SU", "EU", "PU", "XU"]],
  ["ondi", ["EE", "CX", "LA", "RR", "XP", "XX", "XR", "RP"]],
];

/** The forms that can know this code, in the order to ask them. */
function queries(code: string, kind: CorreoKind): Record<string, string>[] {
  // The DNI and passport forms take 12 digits, with zeros in front.
  if (kind === "dni") return [{ action: "ondng", id: code.padStart(12, "0") }];
  if (kind === "passport") return [{ action: "onpa", id: code.padStart(12, "0") }];
  const upu = /^([A-Z]{2})(\d{9})([A-Z]{2})$/u.exec(code);
  if (upu && upu[3] === "AR") {
    const [, product = "", id = ""] = upu;
    return NATIONAL.filter(([, products]) => products.includes(product)).map(([action]) => ({
      action,
      producto: product,
      id,
      pais: "AR",
    }));
  }
  // From another country to Argentina.
  if (upu) return [{ action: "oidn", id: code }];
  return [
    { action: "ecommerce", id: code },
    { action: "mercadolibre", id: code },
  ];
}

function toShipment(code: string, rows: Record<string, string>[]): Shipment {
  const events = rows
    .map((row) => {
      const what = pick(row, /historia|evento|descrip/u);
      const state = pick(row, /estado|motivo/u);
      return {
        at: argentinaTime(pick(row, /fecha/u)),
        text: [what, state].filter((part) => part && part !== "0").join(". "),
        place: pick(row, /planta|oficina|sucursal|lugar/u),
      };
    })
    .filter((event) => event.text);
  const sorted = newestFirst(events);
  const status = sorted[0]?.text ?? null;
  return {
    courier: "correo",
    code,
    status,
    delivered: saysDelivered(status),
    note: null,
    sender: null,
    events: sorted,
  };
}

/** The events table in one form's answer, or null when that form has no such shipment. */
async function ask(query: Record<string, string>): Promise<Record<string, string>[] | null> {
  const response = await fetch(API, {
    method: "POST",
    body: new URLSearchParams(query),
    cache: "no-store",
  });
  if (!response.ok) throw new Error(`Correo Argentino: HTTP ${response.status}`);
  // The table of events is the one with a date column.
  const rows = htmlTables(await response.text()).find((table) =>
    table.some((row) => pick(row, /fecha/u)),
  );
  return rows && rows.length > 0 ? rows : null;
}

/**
 * The shipment with this Correo Argentino number, or null when Correo has none. The forms that
 * can know the number are asked at once (three at most); the first in order with events wins.
 */
export async function trackCorreo(code: string, kind: CorreoKind): Promise<Shipment | null> {
  const answers = await Promise.all(queries(code, kind).map((query) => ask(query)));
  const rows = answers.find((answer) => answer !== null);
  return rows ? toShipment(code, rows) : null;
}
