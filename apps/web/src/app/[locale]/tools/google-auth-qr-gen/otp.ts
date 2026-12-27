import type { Messages } from "@/i18n/messages/en";

// One-time password entries: validation and the `otpauth://` URI that a QR code holds.
// URI format: https://github.com/google/google-authenticator/wiki/Key-Uri-Format

export const OTP_TYPES = ["totp", "hotp"] as const;
export const ALGORITHMS = ["SHA1", "SHA256", "SHA512"] as const;
export const DIGITS = [6, 7, 8] as const;

export type OtpEntry = {
  type: (typeof OTP_TYPES)[number];
  secret: string;
  label: string;
  issuer: string;
  algorithm: (typeof ALGORITHMS)[number];
  digits: (typeof DIGITS)[number];
  /** TOTP only: seconds per code. */
  period: number;
  /** HOTP only: the starting count. */
  counter: number;
};

export type OtpField = Exclude<keyof OtpEntry, "issuer">;
export type OtpErrorKey = keyof Messages["otp"]["errors"];
export type OtpErrors = Partial<Record<OtpField, OtpErrorKey>>;

const BASE32 = /^[A-Z2-7]+$/u;

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : typeof value === "number" ? String(value) : "";
}

/** A whole number from a number or a numeric string; `fallback` when the value is empty. */
function whole(value: unknown, fallback: number): number {
  if (value === undefined || value === null || value === "") return fallback;
  const n = typeof value === "number" ? value : Number(text(value));
  return Number.isInteger(n) ? n : Number.NaN;
}

/**
 * Checks one entry, from the form or from JSON, and fills the defaults (TOTP, SHA1, 6 digits,
 * 30 seconds). Accepts a secret with spaces, lowercase letters or `=` padding, as services often
 * show it, and a type or an algorithm in any case.
 */
export function validateOtp(raw: Record<string, unknown>): { entry?: OtpEntry; errors: OtpErrors } {
  const errors: OtpErrors = {};

  const secret = text(raw.secret)
    .replaceAll(/[\s=-]/gu, "")
    .toUpperCase();
  if (!secret) errors.secret = "secretRequired";
  else if (!BASE32.test(secret)) errors.secret = "secretBase32";

  const label = text(raw.label);
  if (!label) errors.label = "labelRequired";

  const type = (text(raw.type) || "totp").toLowerCase();
  if (!OTP_TYPES.includes(type as OtpEntry["type"])) errors.type = "type";

  const algorithm = (text(raw.algorithm) || "SHA1").toUpperCase().replace("-", "");
  if (!ALGORITHMS.includes(algorithm as OtpEntry["algorithm"])) errors.algorithm = "algorithm";

  const digits = whole(raw.digits, 6);
  if (!DIGITS.includes(digits as OtpEntry["digits"])) errors.digits = "digits";

  const period = whole(raw.period, 30);
  if (type === "totp" && !(period >= 1)) errors.period = "period";

  const counter = whole(raw.counter, 0);
  if (type === "hotp" && !(counter >= 0)) errors.counter = "counter";

  if (Object.keys(errors).length > 0) return { errors };
  return {
    errors,
    entry: {
      type: type as OtpEntry["type"],
      secret,
      label,
      issuer: text(raw.issuer),
      algorithm: algorithm as OtpEntry["algorithm"],
      digits: digits as OtpEntry["digits"],
      period,
      counter,
    },
  };
}

/**
 * Reads JSON that holds one entry or an array of entries. Returns the valid entries and one
 * message per invalid entry; `invalidJson` when the text does not parse.
 */
export function parseOtpJson(json: string): {
  entries: OtpEntry[];
  problems: { index: number; error: OtpErrorKey }[];
  invalidJson: boolean;
} {
  const result = {
    entries: [] as OtpEntry[],
    problems: [] as { index: number; error: OtpErrorKey }[],
  };
  if (!json.trim()) return { ...result, invalidJson: false };

  let data: unknown;
  try {
    data = JSON.parse(json);
  } catch {
    return { ...result, invalidJson: true };
  }

  const items = Array.isArray(data) ? data : [data];
  items.forEach((item: unknown, index) => {
    if (typeof item !== "object" || item === null || Array.isArray(item)) {
      result.problems.push({ index: index + 1, error: "notObject" });
      return;
    }
    const { entry, errors } = validateOtp(item as Record<string, unknown>);
    if (entry) result.entries.push(entry);
    else result.problems.push({ index: index + 1, error: Object.values(errors)[0] ?? "notObject" });
  });
  return { ...result, invalidJson: false };
}

/** The `otpauth://` URI of an entry. Labels and values are percent-encoded (spaces as %20). */
export function otpUri(entry: OtpEntry): string {
  const label = entry.issuer
    ? `${encodeURIComponent(entry.issuer)}:${encodeURIComponent(entry.label)}`
    : encodeURIComponent(entry.label);
  const params: [string, string][] = [["secret", entry.secret]];
  if (entry.issuer) params.push(["issuer", entry.issuer]);
  params.push(["algorithm", entry.algorithm], ["digits", String(entry.digits)]);
  if (entry.type === "totp") params.push(["period", String(entry.period)]);
  else params.push(["counter", String(entry.counter)]);
  const query = params.map(([key, value]) => `${key}=${encodeURIComponent(value)}`).join("&");
  return `otpauth://${entry.type}/${label}?${query}`;
}
