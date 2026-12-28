import "server-only";

import { RESEND_API_KEY, SIGN_IN_FROM } from "@/config/server";
import type { Messages } from "@/i18n/messages";

/** Sends the sign-in link with Resend's REST API. Throws when Resend refuses it. */
export async function sendSignInEmail(
  to: string,
  link: string,
  text: Messages["auth"]["email"],
): Promise<void> {
  if (!RESEND_API_KEY) {
    // On my machine without a key: the link goes to the terminal of `next dev`.
    console.log(`Sign-in link for ${to}: ${link}`);
    return;
  }
  const body = `${text.body}\n\n${link}\n\n${text.ignore}`;
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: SIGN_IN_FROM,
      to: [to],
      subject: text.subject,
      text: body,
      html: `<p>${text.body}</p><p><a href="${link}">${text.button}</a></p><p>${text.ignore}</p>`,
    }),
  });
  if (!response.ok) {
    throw new Error(`Resend refused the email: ${response.status} ${await response.text()}`);
  }
}
