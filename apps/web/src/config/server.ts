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

//#region other
export const CRON_SECRET = process.env.CRON_SECRET;
export const PROXY_ALLOWED_ORIGINS = process.env.PROXY_ALLOWED_ORIGINS;
export const SUPABASE_PROJECT_IDS = process.env.SUPABASE_PROJECT_IDS;
//#endregion

//#region Database
/** The recipes database (Neon). Read on first use, so pages that don't need it build without it. */
export function databaseUrl(): string {
  const value = process.env.DATABASE_URL;
  if (!value) throw new Error('The environment variable "DATABASE_URL" is missing.');
  return value;
}
//#endregion
