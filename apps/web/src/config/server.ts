import "server-only";

//#region Environment
const VERCEL_TARGET_ENV = process.env.VERCEL_TARGET_ENV;
export const ENVIRONMENT =
  VERCEL_TARGET_ENV === "production"
    ? "production"
    : VERCEL_TARGET_ENV === "preview"
      ? "preview"
      : "development";
//#endregion

//#region Database
/** The recipes database (Neon). Read on first use, so pages that don't need it build without it. */
export function databaseUrl(): string {
  const value = process.env.DATABASE_URL;
  if (!value) throw new Error('The environment variable "DATABASE_URL" is missing.');
  return value;
}
//#endregion

//#region Spotify
/** My Spotify app, for the song on the home page. Read on first use, as the database URL is. */
export function spotifyClient(): { id: string; secret: string } {
  const id = process.env.SPOTIFY_CLIENT_ID;
  const secret = process.env.SPOTIFY_CLIENT_SECRET;
  if (!id || !secret) {
    throw new Error(
      'The environment variables "SPOTIFY_CLIENT_ID" and "SPOTIFY_CLIENT_SECRET" are missing.',
    );
  }
  return { id, secret };
}
//#endregion

//#region Google Health
/** My Google Health API client, for the steps on the home page. Read on first use. */
export function googleHealthClient(): { id: string; secret: string } {
  const id = process.env.GOOGLE_HEALTH_CLIENT_ID;
  const secret = process.env.GOOGLE_HEALTH_CLIENT_SECRET;
  if (!id || !secret) {
    throw new Error(
      'The environment variables "GOOGLE_HEALTH_CLIENT_ID" and "GOOGLE_HEALTH_CLIENT_SECRET" are missing.',
    );
  }
  return { id, secret };
}
//#endregion

//#region Sign-in
/** Resend's API key, for the sign-in emails. Without it (on my machine), the link goes to the log. */
export const RESEND_API_KEY = process.env.RESEND_API_KEY;

/** The sender of the sign-in emails. auth.ivanlewin.com is the domain that Resend verified. */
export const SIGN_IN_FROM = "Iván Lewin <noreply@auth.ivanlewin.com>";

/**
 * Where the links in the sign-in emails go. It never comes from the request's Host header, so a
 * request with a false Host cannot make an email with a link to another site.
 */
export function siteOrigin(): string {
  if (ENVIRONMENT === "production") return "https://ivanlewin.com";
  const preview = process.env.VERCEL_BRANCH_URL ?? process.env.VERCEL_URL;
  if (ENVIRONMENT === "preview" && preview) return `https://${preview}`;
  return "http://localhost:3000";
}
//#endregion
