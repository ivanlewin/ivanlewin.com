import { useEffect, useState } from "react";

import { localizedPath } from "@/i18n/config";
import { useLocale, useMessages } from "@/i18n/client";
import { Button } from "@ivanlewin/ui/button";
import { Check, Copy } from "@ivanlewin/ui/icons";
import { Input } from "@ivanlewin/ui/input";

import { encodePicks, type Picks } from "./picks";

const COPIED_FOR_MS = 2000;

/** Copies a link to your picks. A friend who opens it sees their picks next to yours. */
export function SharePanel({ picks }: { picks: Picks }) {
  const text = useMessages().oscars;
  const locale = useLocale();
  const [name, setName] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), COPIED_FOR_MS);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    const query = new URLSearchParams({
      name: name.trim() || text.friend,
      votes: encodePicks(picks),
    });
    const link = `${location.origin}${localizedPath("/oscars/compare", locale)}?${query}`;
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
    } catch {
      // The browser can refuse the clipboard; nothing else depends on it.
    }
  }

  return (
    <section className="flex flex-col gap-3 rounded-xl p-5 surface-tile">
      <div className="flex flex-col gap-1">
        <h2 className="font-medium">{text.share}</h2>
        <p className="text-sm text-pretty text-muted-foreground">{text.shareHint}</p>
      </div>
      <div className="flex gap-2">
        <Input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder={text.yourName}
          aria-label={text.yourName}
          maxLength={40}
        />
        <Button variant="secondary" onClick={() => void copy()}>
          {copied ? <Check /> : <Copy />}
          {copied ? text.copied : text.copyLink}
        </Button>
      </div>
    </section>
  );
}
