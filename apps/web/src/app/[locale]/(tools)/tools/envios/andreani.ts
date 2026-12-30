import "server-only";

import { createCipheriv } from "node:crypto";

import { argentinaTime, newestFirst, plainText, saysDelivered } from "./markup";
import type { Shipment } from "./shipments";

// Andreani's tracking API, as its own tracking page (andreani.com/envio/<number>) calls it: the
// query is a JSON payload, encrypted with AES (CBC) under a key and an IV that the page reads from
// a public file. This server reads the same file, so a new key reaches it within a day, or at once
// when the API turns the old one away.

const ENV_URL = "https://traza-microfrontend.andreani.com/__ENV.js";
const API = "https://tracking-api.andreani.com/api/v3/Tracking";

type Keys = { key: Buffer; iv: Buffer };

type ApiEvent = {
  traduccion?: string;
  fechaEvento?: string;
  sucursal?: { nombre?: string | null } | null;
};
type ApiShipment = {
  numeroAndreani: string;
  fechaEstimadaDeEntrega?: string | null;
  nombreRemitente?: string | null;
  procesoActual?: { titulo?: string | null } | null;
  timelines?: { titulo?: string; traducciones?: ApiEvent[] }[];
};

async function readKeys(fresh: boolean): Promise<Keys> {
  const response = await fetch(
    ENV_URL,
    fresh ? { cache: "no-store" } : { next: { revalidate: 24 * 60 * 60 } },
  );
  if (!response.ok) throw new Error(`Andreani's keys: HTTP ${response.status}`);
  const env = await response.text();
  const value = (name: string) => {
    const match = new RegExp(`"${name}"\\s*:\\s*"([^"]+)"`, "u").exec(env);
    if (!match) throw new Error(`Andreani's keys: no ${name}`);
    return Buffer.from(match[1] ?? "", "utf8");
  };
  return { key: value("NEXT_PUBLIC_API_KEY"), iv: value("NEXT_PUBLIC_API_KEY_IV") };
}

function payload(code: string, { key, iv }: Keys): string {
  const query = JSON.stringify({
    idReceptor: 1,
    idSistema: 1,
    userData: JSON.stringify({ mail: "" }),
    numeroAndreani: code,
  });
  const cipher = createCipheriv(`aes-${key.length * 8}-cbc`, key, iv);
  return Buffer.concat([cipher.update(query, "utf8"), cipher.final()]).toString("base64");
}

async function ask(code: string, fresh: boolean): Promise<Response> {
  const keys = await readKeys(fresh);
  const query = new URLSearchParams({ payload: payload(code, keys) });
  return fetch(`${API}?${query}`, { cache: "no-store" });
}

function toShipment(api: ApiShipment): Shipment {
  const events = (api.timelines ?? []).flatMap((step) =>
    (step.traducciones ?? []).map((event) => ({
      at: argentinaTime(event.fechaEvento ?? null),
      text: plainText(event.traduccion ?? step.titulo ?? ""),
      place: event.sucursal?.nombre?.trim() || null,
    })),
  );
  const status = api.procesoActual?.titulo?.trim() || null;
  return {
    courier: "andreani",
    code: api.numeroAndreani,
    status,
    delivered: saysDelivered(status),
    note: api.fechaEstimadaDeEntrega ? plainText(api.fechaEstimadaDeEntrega) || null : null,
    sender: api.nombreRemitente?.trim() || null,
    events: newestFirst(events.filter((event) => event.text)),
  };
}

/** The shipment with this Andreani number, or null when Andreani has none. */
export async function trackAndreani(code: string): Promise<Shipment | null> {
  let response = await ask(code, false);
  // A rejected key: Andreani may have changed it, so read the file again.
  if (response.status === 401 || response.status === 403) response = await ask(code, true);
  // 204, with the body "null": no shipment has this number.
  if (response.status === 204 || response.status === 404) return null;
  if (!response.ok) throw new Error(`Andreani: HTTP ${response.status}`);
  const api = (await response.json()) as ApiShipment | null;
  return api?.numeroAndreani ? toShipment(api) : null;
}
