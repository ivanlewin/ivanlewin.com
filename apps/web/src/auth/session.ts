import "server-only";

import { neon } from "@neondatabase/serverless";
import { createHash, randomBytes } from "crypto";
import { cookies } from "next/headers";
import { cache } from "react";

import { databaseUrl, ENVIRONMENT } from "@/config/server";
import { constantTimeCompare } from "@/utils/crypto";

// The sessions, as https://lucia-auth.com teaches: no auth library. A session is a row in the
// table `sessions` and a cookie with `id.secret`. The table has only the SHA-256 hash of the
// secret, so a copy of the database cannot sign anyone in.

export const SESSION_COOKIE = "session";
const SESSION_DAYS = 90;

export type User = { id: number; email: string; name: string; admin: boolean };

export function sha256(value: string): string {
  return createHash("sha256").update(value).digest("hex");
}

/** A random string for a URL or a cookie, with `bytes` bytes of randomness. */
export function randomToken(bytes: number): string {
  return randomBytes(bytes).toString("base64url");
}

/** Makes a session for the user and sets its cookie. Only in a server action or route handler. */
export async function startSession(userId: number): Promise<void> {
  const id = randomToken(15);
  const secret = randomToken(32);
  const expires = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);
  const sql = neon(databaseUrl());
  await sql`INSERT INTO sessions (id, secret_hash, user_id, expires_at)
    VALUES (${id}, ${sha256(secret)}, ${userId}, ${expires})`;
  (await cookies()).set(SESSION_COOKIE, `${id}.${secret}`, {
    httpOnly: true,
    // Safari does not keep a secure cookie on http://localhost.
    secure: ENVIRONMENT !== "development",
    sameSite: "lax",
    path: "/",
    expires,
  });
}

/** The signed-in user, or null. Once per request. */
export const getUser = cache(async (): Promise<User | null> => {
  const value = (await cookies()).get(SESSION_COOKIE)?.value;
  const [id, secret] = value?.split(".") ?? [];
  if (!id || !secret) return null;
  const sql = neon(databaseUrl());
  const [row] = await sql`SELECT s.secret_hash, u.id, u.email, u.name, u.admin
    FROM sessions s JOIN users u ON u.id = s.user_id
    WHERE s.id = ${id} AND s.expires_at > now()`;
  if (!row || !constantTimeCompare(row.secret_hash as string, sha256(secret))) return null;
  return {
    id: row.id as number,
    email: row.email as string,
    name: row.name as string,
    admin: row.admin as boolean,
  };
});

/** Ends this browser's session. Only in a server action or route handler. */
export async function endSession(): Promise<void> {
  const store = await cookies();
  const id = store.get(SESSION_COOKIE)?.value.split(".")[0];
  if (id) {
    const sql = neon(databaseUrl());
    await sql`DELETE FROM sessions WHERE id = ${id}`;
  }
  store.delete(SESSION_COOKIE);
}

/** A path on this site, safe to redirect to after sign-in. Not `//other.site` or a full URL. */
export function safeNext(value: unknown): string {
  if (typeof value !== "string" || value.length > 500) return "/";
  if (!value.startsWith("/") || value.startsWith("//") || value.startsWith("/\\")) return "/";
  return value;
}
