import { neon } from "@neondatabase/serverless";
import { createHash, randomBytes } from "node:crypto";
import { execFile } from "node:child_process";
import { createServer } from "node:http";

// Signs in to my Google Health API client once and keeps the refresh token in Postgres (table
// google_health_auth), for my steps on the home page. Run it with `pnpm google-health:auth`; it
// reads .env.local. The client is of the "Desktop app" type, so Google accepts any 127.0.0.1 port
// as the redirect URI. Keep the app "In production" in the Google Auth Platform: in "Testing",
// Google stops the refresh token after 7 days. Run this again when the steps stop showing.

const PORT = 8889;
const REDIRECT_URI = `http://127.0.0.1:${PORT}/callback`;
const SCOPE = "https://www.googleapis.com/auth/googlehealth.activity_and_fitness.readonly";

const clientId = process.env.GOOGLE_HEALTH_CLIENT_ID;
const clientSecret = process.env.GOOGLE_HEALTH_CLIENT_SECRET;
const databaseUrl = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
if (!clientId || !clientSecret)
  throw new Error("Set GOOGLE_HEALTH_CLIENT_ID and GOOGLE_HEALTH_CLIENT_SECRET in .env.local.");
if (!databaseUrl) throw new Error("Set DATABASE_URL in .env.local.");

const state = randomBytes(16).toString("hex");
const verifier = randomBytes(32).toString("base64url");
const authorizeUrl = `https://accounts.google.com/o/oauth2/v2/auth?${new URLSearchParams({
  response_type: "code",
  client_id: clientId,
  scope: SCOPE,
  redirect_uri: REDIRECT_URI,
  state,
  code_challenge: createHash("sha256").update(verifier).digest("base64url"),
  code_challenge_method: "S256",
  // A refresh token, also when I signed in before.
  access_type: "offline",
  prompt: "consent",
})}`;

async function saveToken(code) {
  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "authorization_code",
      code,
      redirect_uri: REDIRECT_URI,
      client_id: clientId,
      client_secret: clientSecret,
      code_verifier: verifier,
    }),
  });
  if (!response.ok)
    throw new Error(`Google token: HTTP ${response.status} ${await response.text()}`);
  const { refresh_token: refreshToken, refresh_token_expires_in: expiresIn } =
    await response.json();
  if (!refreshToken) throw new Error("Google sent no refresh token.");
  if (expiresIn)
    console.warn(
      `This refresh token stops in ${Math.round(expiresIn / 86_400)} days. Set the app to "In production" to keep it.`,
    );

  const sql = neon(databaseUrl);
  await sql`CREATE TABLE IF NOT EXISTS google_health_auth (
    id smallint PRIMARY KEY CHECK (id = 1),
    refresh_token text NOT NULL,
    updated_at timestamptz NOT NULL DEFAULT now()
  )`;
  await sql`INSERT INTO google_health_auth (id, refresh_token) VALUES (1, ${refreshToken})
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
    console.log("Saved the Google Health refresh token in google_health_auth.");
  } catch (error) {
    response.writeHead(500).end("The token exchange failed. See the terminal.");
    console.error(error);
    process.exitCode = 1;
  }
  server.close();
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Open this address to sign in to Google Health:\n${authorizeUrl}`);
  if (process.platform === "darwin") execFile("open", [authorizeUrl]);
});
