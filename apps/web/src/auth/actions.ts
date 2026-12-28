"use server";

import { neon } from "@neondatabase/serverless";
import { redirect } from "next/navigation";

import { databaseUrl, siteOrigin } from "@/config/server";
import { isLocale, localizedPath } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";

import { sendSignInEmail } from "./email";
import { endSession, randomToken, safeNext, sha256, startSession } from "./session";

// Sign-in by email: a person on the allow list (table `users`) types their address and gets a
// link. The link opens a page with a button; only the button uses the token, because some email
// scanners open the links in an email before the person does.

const LINK_MINUTES = 15;
/** Emails for one person in one hour. It keeps a stranger from filling their inbox. */
const MAX_LINKS_PER_HOUR = 3;

export type RequestState = { status: "idle" | "sent" | "invalid" | "failed"; email?: string };

export async function requestSignInLink(
  _previous: RequestState,
  form: FormData,
): Promise<RequestState> {
  const locale = form.get("locale");
  if (!isLocale(locale)) return { status: "failed" };
  const email = String(form.get("email") ?? "")
    .trim()
    .toLowerCase();
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+$/u.test(email)) return { status: "invalid" };

  const sql = neon(databaseUrl());
  // Old links have no use; the rows of the last day stay for the hourly limit.
  await sql`DELETE FROM sign_in_tokens WHERE expires_at < now() - interval '1 day'`;
  const [user] = await sql`SELECT u.id,
      (SELECT count(*) FROM sign_in_tokens t
        WHERE t.user_id = u.id AND t.created_at > now() - interval '1 hour')::int AS recent
    FROM users u WHERE u.email = ${email}`;
  // The answer is the same for an address that is not on the list, or that asked too many times,
  // so the form does not tell who can sign in.
  if (!user || (user.recent as number) >= MAX_LINKS_PER_HOUR) return { status: "sent", email };

  const token = randomToken(32);
  const expires = new Date(Date.now() + LINK_MINUTES * 60 * 1000);
  await sql`INSERT INTO sign_in_tokens (token_hash, user_id, next, expires_at)
    VALUES (${sha256(token)}, ${user.id as number}, ${safeNext(form.get("next"))}, ${expires})`;

  const link = `${siteOrigin()}${localizedPath("/signin/confirm", locale)}?token=${token}`;
  try {
    await sendSignInEmail(email, link, (await getMessages(locale)).auth.email);
  } catch (error) {
    console.error(error);
    return { status: "failed", email };
  }
  return { status: "sent", email };
}

export type ConfirmState = { status: "idle" | "expired" };

/** Uses the token of the link once, starts a session and opens the page the person came from. */
export async function confirmSignIn(
  _previous: ConfirmState,
  form: FormData,
): Promise<ConfirmState> {
  const token = form.get("token");
  if (typeof token !== "string" || token.length > 100) return { status: "expired" };
  const sql = neon(databaseUrl());
  const [row] = await sql`UPDATE sign_in_tokens SET used_at = now()
    WHERE token_hash = ${sha256(token)} AND used_at IS NULL AND expires_at > now()
    RETURNING user_id, next`;
  if (!row) return { status: "expired" };
  await startSession(row.user_id as number);
  redirect(safeNext(row.next));
}

export async function signOut(form: FormData): Promise<void> {
  await endSession();
  redirect(safeNext(form.get("next")));
}
