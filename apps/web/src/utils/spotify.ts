import "server-only";

import { neon } from "@neondatabase/serverless";

import { databaseUrl, spotifyClient } from "@/config/server";

// The song on my Spotify: the one that plays now, else the last one I played. Spotify gives this
// only to an app I signed in to, so `pnpm spotify:auth` signs in once and keeps the refresh token
// in Postgres (table spotify_auth). Spotify can send a new refresh token on a refresh, and then the
// old one stops working, so the token lives in the database, not in an environment variable.

const API = "https://api.spotify.com/v1";

// Spotify's own answers are never cached (`cache: "no-store"`). `getSong` shares one answer for a
// few seconds on this server instance, so a burst of visits or open tabs asks Spotify once, not
// once each (Spotify limits the calls per app). The song is at most that old.

/** How long one answer from Spotify serves the requests on this instance. */
const SHARE_FOR_MS = 5000;

/** The song that the home page shows. */
export type Song = {
  title: string;
  artists: string;
  album: string;
  /** The album cover, about 300 px wide. */
  image: string | null;
  url: string;
  /** True while the song plays. */
  playing: boolean;
  /** When the song stopped, as an ISO date. Null while it plays or is paused. */
  playedAt: string | null;
};

type ApiTrack = {
  type: "track";
  name: string;
  artists: { name: string }[];
  album: { name: string; images: { url: string; width: number | null }[] };
  external_urls: { spotify?: string };
};

/** The access token, kept while this server instance lives. */
let access: { token: string; expiresAt: number } | null = null;

async function accessToken(): Promise<string> {
  if (access && access.expiresAt > Date.now()) return access.token;
  const { id, secret } = spotifyClient();
  const sql = neon(databaseUrl());
  const rows = await sql`SELECT refresh_token FROM spotify_auth WHERE id = 1`;
  const refreshToken = rows[0]?.refresh_token as string | undefined;
  if (!refreshToken) throw new Error("No Spotify refresh token. Run `pnpm spotify:auth`.");

  const response = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${id}:${secret}`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({ grant_type: "refresh_token", refresh_token: refreshToken }),
    cache: "no-store",
  });
  if (!response.ok) throw new Error(`Spotify token: HTTP ${response.status}`);
  const body = (await response.json()) as {
    access_token: string;
    expires_in: number;
    refresh_token?: string;
  };
  if (body.refresh_token && body.refresh_token !== refreshToken) {
    await sql`UPDATE spotify_auth SET refresh_token = ${body.refresh_token}, updated_at = now() WHERE id = 1`;
  }
  // A minute early, so that a token does not expire during a request.
  access = { token: body.access_token, expiresAt: Date.now() + (body.expires_in - 60) * 1000 };
  return access.token;
}

async function get<T>(path: string): Promise<T | null> {
  const response = await fetch(`${API}${path}`, {
    headers: { Authorization: `Bearer ${await accessToken()}` },
    cache: "no-store",
  });
  // 204: nothing plays now.
  if (response.status === 204) return null;
  if (!response.ok) throw new Error(`Spotify ${path}: HTTP ${response.status}`);
  return (await response.json()) as T;
}

function toSong(track: ApiTrack, playing: boolean, playedAt: string | null): Song {
  // Spotify sorts the images from the largest (640) to the smallest (64).
  const images = track.album.images;
  const image = images.find((item) => (item.width ?? 0) <= 300) ?? images.at(-1);
  return {
    title: track.name,
    artists: track.artists.map((artist) => artist.name).join(", "),
    album: track.album.name,
    image: image?.url ?? null,
    url: track.external_urls.spotify ?? "https://open.spotify.com",
    playing,
    playedAt,
  };
}

/** The last call to Spotify on this instance, while it runs or for `SHARE_FOR_MS` after. */
let shared: { since: number; song: Promise<Song | null> } | null = null;

/** The song that plays now, else the last one played. Null when Spotify has neither. */
export function getSong(): Promise<Song | null> {
  if (shared && Date.now() - shared.since < SHARE_FOR_MS) return shared.song;
  const call = { since: Date.now(), song: askSpotify() };
  // A failed call is not shared: the next request asks again.
  call.song.catch(() => {
    if (shared === call) shared = null;
  });
  shared = call;
  return call.song;
}

async function askSpotify(): Promise<Song | null> {
  const now = await get<{ is_playing: boolean; item: ApiTrack | { type: string } | null }>(
    "/me/player/currently-playing",
  );
  // A podcast episode or an ad has no track: the last song shows then.
  if (now?.item?.type === "track") return toSong(now.item as ApiTrack, now.is_playing, null);

  const recent = await get<{ items: { track: ApiTrack; played_at: string }[] }>(
    "/me/player/recently-played?limit=1",
  );
  const last = recent?.items[0];
  return last ? toSong(last.track, false, last.played_at) : null;
}
