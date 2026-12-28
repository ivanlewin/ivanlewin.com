"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";

import { localizedPath } from "@/i18n/config";
import { useLocale, useMessages } from "@/i18n/client";
import { Button } from "@ivanlewin/ui/button";
import { Input } from "@ivanlewin/ui/input";
import { textLinkClass } from "@ivanlewin/ui/text-link";

import { decodePicks } from "../picks";

/** Without a valid link in the URL: a field to paste one. */
export function OpenLink() {
  const text = useMessages().oscars;
  const locale = useLocale();
  const router = useRouter();
  const [link, setLink] = useState("");
  const [invalid, setInvalid] = useState(false);

  function open(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    let query: URLSearchParams;
    try {
      query = new URL(link.trim()).searchParams;
    } catch {
      setInvalid(true);
      return;
    }
    if (!decodePicks(query.get("votes") ?? "")) {
      setInvalid(true);
      return;
    }
    const next = new URLSearchParams({
      name: query.get("name") ?? "",
      votes: query.get("votes") ?? "",
    });
    router.push(`${localizedPath("/oscars/compare", locale)}?${next}` as never);
  }

  return (
    <form onSubmit={open} className="flex flex-col gap-3">
      <p className="text-sm text-pretty text-muted-foreground">{text.compare.paste}</p>
      <div className="flex gap-2">
        <Input
          value={link}
          onChange={(event) => {
            setLink(event.target.value);
            setInvalid(false);
          }}
          placeholder="https://ivanlewin.com/oscars/compare?…"
          aria-label={text.compare.paste}
          aria-invalid={invalid || undefined}
        />
        <Button type="submit" variant="secondary" disabled={link.trim() === ""}>
          {text.compare.open}
        </Button>
      </div>
      {invalid ? <p className="text-sm text-destructive">{text.compare.invalid}</p> : null}
    </form>
  );
}

/** With a link but no sign-in: there are no picks of yours to show. Sign-in comes back here. */
export function NoBallot() {
  const messages = useMessages();
  const locale = useLocale();
  const params = useSearchParams();
  const here = localizedPath(`/oscars/compare?${params}`, locale);
  const signIn = localizedPath(`/signin?next=${encodeURIComponent(here)}`, locale);
  return (
    <p className="text-sm text-pretty text-muted-foreground">
      {messages.oscars.compare.noBallot}{" "}
      <a href={signIn} className={textLinkClass}>
        {messages.auth.title}
      </a>
    </p>
  );
}
