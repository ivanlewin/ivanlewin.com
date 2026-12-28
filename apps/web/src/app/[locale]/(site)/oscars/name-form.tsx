"use client";

import { localizedPath } from "@/i18n/config";
import { useLocale, useMessages } from "@/i18n/client";
import { Button } from "@ivanlewin/ui/button";
import { Input } from "@ivanlewin/ui/input";

import { useMyName } from "./my-name";
import { MAX_NAME } from "./names";

/** Asks whose ballot to open. A plain GET form: it opens /oscars?name=…, also without JavaScript. */
export function NameForm({ invalid = false }: { invalid?: boolean }) {
  const text = useMessages().oscars;
  const locale = useLocale();
  const myName = useMyName();

  return (
    <form
      action={localizedPath("/oscars", locale)}
      className="flex flex-col gap-3 rounded-xl p-5 surface-tile"
    >
      <label htmlFor="oscars-name" className="font-medium">
        {text.yourName}
      </label>
      <p id="oscars-name-hint" className="text-sm text-pretty text-muted-foreground">
        {text.nameHint}
      </p>
      <div className="flex gap-2">
        <Input
          // The remembered name is known only after hydration; the key fills it in then.
          key={myName}
          id="oscars-name"
          name="name"
          defaultValue={myName}
          required
          maxLength={MAX_NAME}
          autoComplete="nickname"
          aria-describedby="oscars-name-hint"
          aria-invalid={invalid || undefined}
        />
        <Button type="submit">{text.openBallot}</Button>
      </div>
      {invalid ? <p className="text-sm text-destructive">{text.nameInvalid}</p> : null}
    </form>
  );
}
