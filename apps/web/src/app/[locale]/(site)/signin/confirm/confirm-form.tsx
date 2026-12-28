"use client";

import { useActionState } from "react";

import { confirmSignIn, type ConfirmState } from "@/auth/actions";
import { useMessages } from "@/i18n/client";
import { LocaleLink } from "@/i18n/link";
import { Button } from "@ivanlewin/ui/button";
import { textLinkClass } from "@ivanlewin/ui/text-link";

/** The button that uses the link's token. On success, the action opens the next page. */
export function ConfirmForm({ token }: { token: string }) {
  const text = useMessages().auth;
  const [state, action, pending] = useActionState<ConfirmState, FormData>(confirmSignIn, {
    status: "idle",
  });

  if (state.status === "expired" || !token) {
    return (
      <p role="alert" className="text-pretty">
        {text.expired}{" "}
        <LocaleLink href="/signin" className={textLinkClass}>
          {text.newLink}
        </LocaleLink>
      </p>
    );
  }

  return (
    <form action={action}>
      <input type="hidden" name="token" value={token} />
      <Button type="submit" disabled={pending}>
        {text.confirm}
      </Button>
    </form>
  );
}
