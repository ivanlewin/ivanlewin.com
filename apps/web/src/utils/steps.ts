import "server-only";

import { neon } from "@neondatabase/serverless";

import { databaseUrl, googleHealthClient } from "@/config/server";

// My steps today, from my Fitbit Air through the Google Health API. Google gives them only to a
// client I signed in to, so `pnpm google-health:auth` signs in once and keeps the refresh token in
// Postgres (table google_health_auth), as the Spotify song does. The number grows each time the
// band syncs with the Google Health app on my phone.

const API = "https://health.googleapis.com/v4/users/me";

/** "Today" is the day where I live. */
const TIME_ZONE = "America/Argentina/Buenos_Aires";

/** The access token, kept while this server instance lives. */
let access: { token: string; expiresAt: number } | null = null;

async function accessToken(): Promise<string> {
  if (access && access.expiresAt > Date.now()) return access.token;
  const { id, secret } = googleHealthClient();
  const sql = neon(databaseUrl());
  const rows = await sql`SELECT refresh_token FROM google_health_auth WHERE id = 1`;
  const refreshToken = rows[0]?.refresh_token as string | undefined;
  if (!refreshToken)
    throw new Error("No Google Health refresh token. Run `pnpm google-health:auth`.");

  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: refreshToken,
      client_id: id,
      client_secret: secret,
    }),
  });
  if (!response.ok) throw new Error(`Google token: HTTP ${response.status}`);
  const body = (await response.json()) as {
    access_token: string;
    expires_in: number;
    refresh_token?: string;
  };
  if (body.refresh_token && body.refresh_token !== refreshToken) {
    await sql`UPDATE google_health_auth SET refresh_token = ${body.refresh_token}, updated_at = now() WHERE id = 1`;
  }
  // A minute early, so that a token does not expire during a request.
  access = { token: body.access_token, expiresAt: Date.now() + (body.expires_in - 60) * 1000 };
  return access.token;
}

type CivilDate = { year: number; month: number; day: number };

/** Today in my time zone. */
function today(): CivilDate {
  const parts = new Intl.DateTimeFormat("en", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }).formatToParts(new Date());
  const part = (type: string) => Number(parts.find((item) => item.type === type)?.value);
  return { year: part("year"), month: part("month"), day: part("day") };
}

function nextDay({ year, month, day }: CivilDate): CivilDate {
  const date = new Date(Date.UTC(year, month - 1, day + 1));
  return { year: date.getUTCFullYear(), month: date.getUTCMonth() + 1, day: date.getUTCDate() };
}

const MIDNIGHT = { hours: 0, minutes: 0, seconds: 0, nanos: 0 };

/** The steps I took today, from midnight where I live. 0 when the band has no data yet. */
export async function getStepsToday(): Promise<number> {
  const start = today();
  // The range is closed-open: it ends at midnight of the next day.
  const response = await fetch(`${API}/dataTypes/steps/dataPoints:dailyRollUp`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${await accessToken()}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      range: {
        start: { date: start, time: MIDNIGHT },
        end: { date: nextDay(start), time: MIDNIGHT },
      },
      windowSizeDays: 1,
    }),
  });
  if (!response.ok) throw new Error(`Google Health steps: HTTP ${response.status}`);
  const body = (await response.json()) as {
    rollupDataPoints?: { steps?: { countSum?: string } }[];
  };
  // With no data for the day, the point has no `steps` field.
  return Number(body.rollupDataPoints?.[0]?.steps?.countSum ?? 0);
}
