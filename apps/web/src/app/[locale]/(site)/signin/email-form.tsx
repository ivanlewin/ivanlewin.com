"use client";

import { useActionState } from "react";

import { requestSignInLink, type RequestState } from "@/auth/actions";
import { useLocale, useMessages } from "@/i18n/client";
import { format } from "@/i18n/format";
import { Button } from "@ivanlewin/ui/button";
import { Input } from "@ivanlewin/ui/input";

/** The email address to send the sign-in link to. */
export function EmailForm({ next }: { next: string }) {
  const text = useMessages().auth;
  const locale = useLocale();
  const [state, action, pending] = useActionState<RequestState, FormData>(requestSignInLink, {
    status: "idle",
  });

  if (state.status === "sent") {
    return (
      <output className="block rounded-xl p-5 text-pretty surface-tile">
        {format(text.sent, { email: state.email ?? "" })}
      </output>
    );
  }

  return (
    <form action={action} className="flex flex-col gap-3 rounded-xl p-5 surface-tile">
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="next" value={next} />
      <label htmlFor="signin-email" className="font-medium">
        {text.emailLabel}
      </label>
      <div className="flex gap-2">
        <Input
          id="signin-email"
          name="email"
          type="email"
          required
          maxLength={254}
          autoComplete="email"
          defaultValue={state.email}
          aria-invalid={state.status === "invalid" || undefined}
        />
        <Button type="submit" disabled={pending}>
          {pending ? text.sending : text.send}
        </Button>
      </div>
      {state.status === "invalid" ? (
        <p className="text-sm text-destructive">{text.invalid}</p>
      ) : null}
      {state.status === "failed" ? (
        <p role="alert" className="text-sm text-destructive">
          {text.failed}
        </p>
      ) : null}
    </form>
  );
}
