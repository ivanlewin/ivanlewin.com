import "server-only";

// Small readers for the couriers' answers: HTML (Correo Argentino), XML (OCA) and HTML inside
// JSON (Andreani). The answers are small and simple, so regular expressions do; the page shows
// only the plain text that comes out.

const ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  aacute: "á",
  eacute: "é",
  iacute: "í",
  oacute: "ó",
  uacute: "ú",
  ntilde: "ñ",
  uuml: "ü",
  Aacute: "Á",
  Eacute: "É",
  Iacute: "Í",
  Oacute: "Ó",
  Uacute: "Ú",
  Ntilde: "Ñ",
  deg: "°",
  iexcl: "¡",
  iquest: "¿",
};

function decodeEntities(text: string): string {
  return text.replaceAll(/&(#x[\da-f]+|#\d+|[a-z]+);/giu, (entity, name: string) => {
    if (name.startsWith("#x") || name.startsWith("#X")) {
      return String.fromCodePoint(Number.parseInt(name.slice(2), 16));
    }
    if (name.startsWith("#")) return String.fromCodePoint(Number(name.slice(1)));
    return ENTITIES[name] ?? entity;
  });
}

/** The text of an HTML or XML fragment: no tags, entities decoded, spaces collapsed. */
export function plainText(markup: string): string {
  return (
    decodeEntities(markup.replaceAll(/<br\s*\/?>|<\/p>/giu, " ").replaceAll(/<[^>]*>/gu, ""))
      .replaceAll(/\s+/gu, " ")
      // Andreani writes "Motivo: No Responde Llamado ." with a space before the period.
      .replaceAll(/ ([.,;:])/gu, "$1")
      .trim()
  );
}

/**
 * The rows of each `<table>` in an HTML page, keyed by their column names in lower case. A table
 * without `<th>` cells has no names, so it gives no rows. A row ends where the next `<tr>` starts:
 * Correo Argentino leaves its rows open.
 */
export function htmlTables(html: string): Record<string, string>[][] {
  return [...html.matchAll(/<table\b[^>]*>([\s\S]*?)<\/table>/giu)].map(([, table = ""]) => {
    const names = [...table.matchAll(/<th\b[^>]*>([\s\S]*?)<\/th>/giu)].map(([, cell = ""]) =>
      plainText(cell).toLowerCase(),
    );
    if (names.length === 0) return [];
    return table
      .split(/<tr\b[^>]*>/iu)
      .slice(1)
      .map((row) => [...row.matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/giu)].map(([, c]) => c))
      .filter((cells) => cells.length > 0)
      .map((cells) =>
        Object.fromEntries(names.map((name, i) => [name, plainText(cells[i] ?? "")])),
      );
  });
}

/**
 * The rows of a .NET DataSet in XML: each `<Table>` element (`<Table1>`, …) and its child
 * elements, keyed by their names in lower case.
 */
export function dataSetRows(xml: string): Record<string, string>[] {
  return [...xml.matchAll(/<(Table\w*)\b[^>]*>([\s\S]*?)<\/\1>/gu)].map(([, , row = ""]) =>
    Object.fromEntries(
      [...row.matchAll(/<(\w+)\b[^>]*>([^<]*)<\/\1>/gu)].map(([, name = "", value = ""]) => [
        name.toLowerCase(),
        plainText(value),
      ]),
    ),
  );
}

/** The value of the first key that `pattern` matches, or null when it is missing or empty. */
export function pick(row: Record<string, string>, pattern: RegExp): string | null {
  const key = Object.keys(row).find((name) => pattern.test(name));
  return key && row[key] ? row[key] : null;
}

/** A part of a date or time in two digits; a missing one is zero. */
function two(part: string | undefined): string {
  return (part ?? "00").padStart(2, "0");
}

/**
 * A time in Argentina, as the couriers write it, in ISO 8601 with Argentina's offset (it has had
 * no summer time since 2009): `2026-11-25T12:35:54.98`, `25-11-2026 12:35` or `25/11/2026`. The
 * milliseconds stay, as OCA can log two states within one second.
 */
export function argentinaTime(value: string | null): string | null {
  if (!value) return null;
  const iso = /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2})(?:\.(\d{1,3}))?)?)?/u.exec(
    value,
  );
  const local = /^(\d{1,2})[-/](\d{1,2})[-/](\d{4})(?:\s+(\d{1,2}):(\d{2})(?::(\d{2}))?)?/u.exec(
    value.trim(),
  );
  const parts = iso
    ? { y: iso[1], mo: iso[2], d: iso[3], h: iso[4], mi: iso[5], s: iso[6], ms: iso[7] }
    : local
      ? { y: local[3], mo: local[2], d: local[1], h: local[4], mi: local[5], s: local[6], ms: "" }
      : null;
  if (!parts) return null;
  const fraction = parts.ms ? `.${parts.ms.padEnd(3, "0")}` : "";
  const text = `${parts.y}-${two(parts.mo)}-${two(parts.d)}T${two(parts.h)}:${two(parts.mi)}:${two(parts.s)}${fraction}-03:00`;
  return Number.isNaN(Date.parse(text)) ? null : text;
}

/** Newest first. Events without a time keep their place after the ones with one. */
export function newestFirst<T extends { at: string | null }>(events: T[]): T[] {
  return events
    .map((event, index) => ({ event, index }))
    .toSorted((a, b) => {
      if (a.event.at && b.event.at) {
        return Date.parse(b.event.at) - Date.parse(a.event.at) || a.index - b.index;
      }
      if (a.event.at) return -1;
      if (b.event.at) return 1;
      return a.index - b.index;
    })
    .map(({ event }) => event);
}

/**
 * Whether a courier's words say the shipment arrived: "Entregado" (not "No entregado"), Correo
 * Argentino's "Entrega en sucursal" (collected at the branch it waited at), or the postal event
 * "Deliver item" of an item from abroad.
 */
export function saysDelivered(text: string | null): boolean {
  if (!text) return false;
  if (/^deliver item\b|entrega en sucursal/iu.test(text)) return true;
  return /entregad[oa]/iu.test(text) && !/no\s+entregad|devuel/iu.test(text);
}
