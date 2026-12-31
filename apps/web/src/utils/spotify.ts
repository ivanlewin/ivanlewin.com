import "server-only";

import { neon } from "@neondatabase/serverless";

import { databaseUrl, spotifyClient } from "@/config/server";

// The song on my Spotify: the one that plays now, else the last one I played. Spotify gives this
// only to an app I signed in to, so `pnpm spotify:auth` signs in once and keeps the refresh token
// in Postgres (table spotify_auth). Spotify can send a new refresh token on a refresh, and then the
// old one stops working, so the token lives in the database, not in an environment variable.

const API = "https://api.spotify.com/v1";

// The requests set no `cache` option, so a page that shows the song can still be prerendered and
// rebuilt on its own schedule (`revalidate`). `cache: "no-store"` would render it on each request.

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

async function accessToken(client: { id: string; secret: string }): Promise<string> {
  if (access && access.expiresAt > Date.now()) return access.token;
  const { id, secret } = client;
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

async function get<T>(path: string, client: { id: string; secret: string }): Promise<T | null> {
  const response = await fetch(`${API}${path}`, {
    headers: { Authorization: `Bearer ${await accessToken(client)}` },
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

/** The song that plays now, else the last one played. Null when Spotify has neither. */
export async function getSong(): Promise<Song | null> {
  // Without the app's id and secret (only allowed outside production), there is no song.
  const client = spotifyClient();
  if (!client) return null;
  const now = await get<{ is_playing: boolean; item: ApiTrack | { type: string } | null }>(
    "/me/player/currently-playing",
    client,
  );
  // A podcast episode or an ad has no track: the last song shows then.
  if (now?.item?.type === "track") return toSong(now.item as ApiTrack, now.is_playing, null);

  const recent = await get<{ items: { track: ApiTrack; played_at: string }[] }>(
    "/me/player/recently-played?limit=1",
    client,
  );
  const last = recent?.items[0];
  return last ? toSong(last.track, false, last.played_at) : null;
}
