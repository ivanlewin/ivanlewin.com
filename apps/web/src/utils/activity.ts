import "server-only";

import { neon } from "@neondatabase/serverless";

import { databaseUrl, googleHealthClient } from "@/config/server";

// My steps and distance in the last 24 hours, from my Fitbit Air through the Google Health API. Google gives them only to a
// client I signed in to, so `pnpm google-health:auth` signs in once and keeps the refresh token in
// Postgres (table google_health_auth), as the Spotify song does. The number grows each time the
// band syncs with the Google Health app on my phone.

const API = "https://health.googleapis.com/v4/users/me";

/** The access token, kept while this server instance lives. */
let access: { token: string; expiresAt: number } | null = null;

async function accessToken(client: { id: string; secret: string }): Promise<string> {
  if (access && access.expiresAt > Date.now()) return access.token;
  const { id, secret } = client;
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

const DAY_MS = 24 * 60 * 60 * 1000;

/** What the home page shows of my last 24 hours. */
export type Activity = {
  steps: number;
  /** In meters. */
  distance: number;
};

type Rollup = {
  rollupDataPoints?: {
    steps?: { countSum?: string };
    distance?: { millimetersSum?: string };
  }[];
};

/** The sum of `type` in the last 24 hours, as one rolled-up window. */
async function lastDay(type: "steps" | "distance", token: string): Promise<Rollup> {
  // To the minute: Google keeps steps and distance by the minute.
  const end = Math.floor(Date.now() / 60_000) * 60_000;
  // The range is closed-open, and one window of 24 hours covers it.
  const response = await fetch(`${API}/dataTypes/${type}/dataPoints:rollUp`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      range: {
        startTime: new Date(end - DAY_MS).toISOString(),
        endTime: new Date(end).toISOString(),
      },
      windowSize: `${DAY_MS / 1000}s`,
    }),
  });
  if (!response.ok) throw new Error(`Google Health ${type}: HTTP ${response.status}`);
  return (await response.json()) as Rollup;
}

type Point = NonNullable<Rollup["rollupDataPoints"]>[number];

/** The sum of one value over the points of `rollup`. */
function sum(rollup: Rollup, value: (point: Point) => string | undefined): number {
  return (rollup.rollupDataPoints ?? []).reduce(
    (total, point) => total + Number(value(point) ?? 0),
    0,
  );
}

/**
 * My steps and distance in the last 24 hours. When the band was off my wrist all the time, a point
 * has no value field, so the sum is 0.
 */
export async function getActivityLastDay(): Promise<Activity | null> {
  // Without the client's id and secret (only allowed outside production), there is no activity.
  const client = googleHealthClient();
  if (!client) return null;
  const token = await accessToken(client);
  const [steps, distance] = await Promise.all([
    lastDay("steps", token),
    lastDay("distance", token),
  ]);
  return {
    steps: sum(steps, (point) => point.steps?.countSum),
    distance: sum(distance, (point) => point.distance?.millimetersSum) / 1000,
  };
}
