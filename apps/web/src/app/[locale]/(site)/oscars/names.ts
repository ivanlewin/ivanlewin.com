// A ballot belongs to a name. There is no password (the user's choice, for now): a person types
// their name and gets their picks, so anyone who types the same name gets the same ballot.

export const MAX_NAME = 40;

/** The name as typed, without extra spaces. Null when it is empty or too long. */
export function cleanName(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const name = value.normalize("NFC").trim().replaceAll(/\s+/gu, " ");
  return name.length > 0 && name.length <= MAX_NAME ? name : null;
}

/** What finds a ballot: "Iván" and "  iván" open the same one. Takes a clean name. */
export function nameKey(name: string): string {
  return name.toLowerCase();
}
