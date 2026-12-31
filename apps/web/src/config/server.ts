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

//#region Home page cards
/**
 * The id and secret of an OAuth client from two environment variables. Production needs them;
 * elsewhere (my machine, previews) they are optional: without them the client is null and its card
 * does not show.
 */
function oauthClient(idName: string, secretName: string): { id: string; secret: string } | null {
  const id = process.env[idName];
  const secret = process.env[secretName];
  if (id && secret) return { id, secret };
  if (ENVIRONMENT !== "production") return null;
  throw new Error(`The environment variables "${idName}" and "${secretName}" are missing.`);
}

/** My Spotify app, for the song on the home page. Read on first use, as the database URL is. */
export function spotifyClient() {
  return oauthClient("SPOTIFY_CLIENT_ID", "SPOTIFY_CLIENT_SECRET");
}

/** My Google Health API client, for my activity on the home page. Read on first use. */
export function googleHealthClient() {
  return oauthClient("GOOGLE_HEALTH_CLIENT_ID", "GOOGLE_HEALTH_CLIENT_SECRET");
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
