// A shipment: a package or letter that a courier carries, found by its tracking number. Each
// courier answers in its own shape; the server (track.ts) turns each answer into a `Shipment`.

export const COURIERS = ["andreani", "correo", "oca"] as const;
export type Courier = (typeof COURIERS)[number];

export const COURIER_NAMES: Record<Courier, string> = {
  andreani: "Andreani",
  correo: "Correo Argentino",
  oca: "OCA",
};

/** Correo Argentino tracks a DNI or a passport by its own number, not by a tracking number. */
export const CORREO_KINDS = ["package", "dni", "passport"] as const;
export type CorreoKind = (typeof CORREO_KINDS)[number];

/** What a person looks up. `kind` is Correo Argentino's only. */
export type Lookup = { courier: Courier; code: string; kind: CorreoKind };

export type ShipmentEvent = {
  /** ISO 8601 with the offset of Argentina (-03:00), or null when the courier gave no time. */
  at: string | null;
  /** The courier's words, in Spanish, as plain text. */
  text: string;
  /** The branch or plant, when the courier names one. */
  place: string | null;
};

export type Shipment = {
  courier: Courier;
  code: string;
  /** The latest state, in the courier's words ("Entregado"). */
  status: string | null;
  delivered: boolean;
  /** A sentence about the delivery, when the courier gives one. */
  note: string | null;
  sender: string | null;
  /** Newest first. */
  events: ShipmentEvent[];
};

export function isCourier(value: unknown): value is Courier {
  return typeof value === "string" && (COURIERS as readonly string[]).includes(value);
}

export function isCorreoKind(value: unknown): value is CorreoKind {
  return typeof value === "string" && (CORREO_KINDS as readonly string[]).includes(value);
}

/** A tracking number as the couriers take it: no spaces or dashes, in capitals. */
export function normalizeCode(code: string): string {
  return code.replaceAll(/[\s.-]/gu, "").toUpperCase();
}

export function isValidCode(code: string): boolean {
  return /^[A-Z0-9]{4,40}$/u.test(code);
}

/** The courier that a tracking number's shape suggests, or null when it can be any. */
export function guessCourier(code: string): Courier | null {
  // Correo Argentino's letters and parcels, as the UPU numbers them: CP123456789AR.
  if (/^[A-Z]{2}\d{9}[A-Z]{2}$/u.test(code)) return "correo";
  // A shop's parcel reference (MiCorreo): 000, the client's digits, a serial with a letter, then
  // three digits, 23 characters in all.
  if (/^(?=[0-9A-Z]{23}$)000\d{7,}[A-Z][0-9A-Z]*\d{3}$/u.test(code)) return "correo";
  if (/^36\d{13}$/u.test(code)) return "andreani";
  // OCA's shipping numbers have 19 digits.
  if (/^\d{19}$/u.test(code)) return "oca";
  return null;
}

/** The courier's own tracking page. Only Andreani's takes the number in its URL. */
export function courierPage(courier: Courier, code: string): string {
  switch (courier) {
    case "andreani":
      return `https://www.andreani.com/envio/${encodeURIComponent(code)}`;
    case "correo":
      return "https://www.correoargentino.com.ar/seguimiento-de-envios";
    case "oca":
      return "https://www.oca.com.ar/Busquedas/Envios";
  }
}

/** The page's URL query for a lookup, so a link opens it again. */
export function lookupQuery({ courier, code, kind }: Lookup): string {
  const query = new URLSearchParams({ courier, code });
  if (courier === "correo" && kind !== "package") query.set("kind", kind);
  return query.toString();
}

/** A lookup from a URL query, or null when it has none or a bad one. */
export function parseLookup(query: URLSearchParams): Lookup | null {
  const courier = query.get("courier");
  const code = normalizeCode(query.get("code") ?? "");
  const kind = query.get("kind") ?? "package";
  if (!isCourier(courier) || !isValidCode(code) || !isCorreoKind(kind)) return null;
  return { courier, code, kind: courier === "correo" ? kind : "package" };
}
