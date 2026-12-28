import { neon } from "@neondatabase/serverless";
import { randomBytes } from "node:crypto";
import { execFile } from "node:child_process";
import { createServer } from "node:http";

// Signs in to my Spotify app once and keeps the refresh token in Postgres (table spotify_auth),
// for the song on the home page. Run it with `pnpm spotify:auth`; it reads .env.local. The app's
// redirect URI in the Spotify dashboard must be exactly REDIRECT_URI. Spotify's refresh tokens last
// 180 days, so run it again when the song stops showing.

const PORT = 8888;
const REDIRECT_URI = `http://127.0.0.1:${PORT}/callback`;
const SCOPES = "user-read-currently-playing user-read-recently-played";

const clientId = process.env.SPOTIFY_CLIENT_ID;
const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;
const databaseUrl = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
if (!clientId || !clientSecret)
  throw new Error("Set SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET in .env.local.");
if (!databaseUrl) throw new Error("Set DATABASE_URL in .env.local.");

const state = randomBytes(16).toString("hex");
const authorizeUrl = `https://accounts.spotify.com/authorize?${new URLSearchParams({
  response_type: "code",
  client_id: clientId,
  scope: SCOPES,
  redirect_uri: REDIRECT_URI,
  state,
})}`;

async function saveToken(code) {
  const response = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "authorization_code",
      code,
      redirect_uri: REDIRECT_URI,
    }),
  });
  if (!response.ok)
    throw new Error(`Spotify token: HTTP ${response.status} ${await response.text()}`);
  const { refresh_token: refreshToken } = await response.json();
  if (!refreshToken) throw new Error("Spotify sent no refresh token.");

  const sql = neon(databaseUrl);
  await sql`CREATE TABLE IF NOT EXISTS spotify_auth (
    id smallint PRIMARY KEY CHECK (id = 1),
    refresh_token text NOT NULL,
    updated_at timestamptz NOT NULL DEFAULT now()
  )`;
  await sql`INSERT INTO spotify_auth (id, refresh_token) VALUES (1, ${refreshToken})
    ON CONFLICT (id) DO UPDATE SET refresh_token = EXCLUDED.refresh_token, updated_at = now()`;
}

const server = createServer(async (request, response) => {
  const url = new URL(request.url ?? "/", REDIRECT_URI);
  if (url.pathname !== "/callback") {
    response.writeHead(404).end();
    return;
  }
  const code = url.searchParams.get("code");
  if (url.searchParams.get("state") !== state || !code) {
    response.writeHead(400).end(`Sign-in failed: ${url.searchParams.get("error") ?? "bad state"}`);
    return;
  }
  try {
    await saveToken(code);
    response
      .writeHead(200)
      .end("Done. The refresh token is in the database. You can close this tab.");
    console.log("Saved the Spotify refresh token in spotify_auth.");
  } catch (error) {
    response.writeHead(500).end("The token exchange failed. See the terminal.");
    console.error(error);
    process.exitCode = 1;
  }
  server.close();
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Open this address to sign in to Spotify:\n${authorizeUrl}`);
  if (process.platform === "darwin") execFile("open", [authorizeUrl]);
});
