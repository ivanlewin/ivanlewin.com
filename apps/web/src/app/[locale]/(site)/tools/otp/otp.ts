import type { Messages } from "@/i18n/messages/en";

// One-time password entries: validation and the `otpauth://` key URI that a QR code holds.
// URI format: https://github.com/google/google-authenticator/wiki/Key-Uri-Format

export const ALGORITHMS = ["SHA1", "SHA256", "SHA512"] as const;
export const DIGITS = [6, 7, 8] as const;

export type OtpEntry = {
  type: "totp" | "hotp";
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

export type OtpErrors = Partial<
  Record<"secret" | "label" | "digits" | "period" | "counter", keyof Messages["otp"]["errors"]>
>;

type Fields = Record<string, FormDataEntryValue | undefined>;

const BASE32 = /^[A-Z2-7]+$/u;

function text(value: FormDataEntryValue | undefined): string {
  return typeof value === "string" ? value.trim() : "";
}

/** A whole number from a numeric string; `fallback` when the value is empty. */
function whole(value: FormDataEntryValue | undefined, fallback: number): number {
  if (value === undefined || value === "") return fallback;
  const n = Number(text(value));
  return Number.isInteger(n) ? n : Number.NaN;
}

/**
 * Checks the form's fields and fills the defaults (6 digits, 30 seconds). The type and the
 * algorithm come from radio buttons, so they are always valid. Accepts a secret with spaces,
 * lowercase letters or `=` padding, as services often show it.
 */
export function validateOtp(
  fields: Fields,
  type: OtpEntry["type"],
  algorithm: OtpEntry["algorithm"],
): { entry?: OtpEntry; errors: OtpErrors } {
  const errors: OtpErrors = {};

  const secret = text(fields.secret)
    .replaceAll(/[\s=-]/gu, "")
    .toUpperCase();
  if (!secret) errors.secret = "secretRequired";
  else if (!BASE32.test(secret)) errors.secret = "secretBase32";

  const label = text(fields.label);
  if (!label) errors.label = "labelRequired";

  const digits = whole(fields.digits, 6);
  if (!DIGITS.includes(digits as OtpEntry["digits"])) errors.digits = "digits";

  const period = whole(fields.period, 30);
  if (type === "totp" && !(period >= 1)) errors.period = "period";

  const counter = whole(fields.counter, 0);
  if (type === "hotp" && !(counter >= 0)) errors.counter = "counter";

  if (Object.keys(errors).length > 0) return { errors };
  return {
    errors,
    entry: {
      type,
      secret,
      label,
      issuer: text(fields.issuer),
      algorithm,
      digits: digits as OtpEntry["digits"],
      period,
      counter,
    },
  };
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
