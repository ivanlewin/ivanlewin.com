import { useEffect, useState } from "react";

import { localizedPath } from "@/i18n/config";
import { useLocale, useMessages } from "@/i18n/client";
import { Button } from "@ivanlewin/ui/button";
import { Check, Copy } from "@ivanlewin/ui/icons";

import { encodePicks, type Picks } from "./picks";

const COPIED_FOR_MS = 2000;

/** Copies a link to the picks. A friend who opens it sees their picks next to these. */
export function SharePanel({ name, picks }: { name: string; picks: Picks }) {
  const text = useMessages().oscars;
  const locale = useLocale();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), COPIED_FOR_MS);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    // The old app's link format, so its links still work: the picks are in the link.
    const query = new URLSearchParams({ name, votes: encodePicks(picks) });
    const link = `${location.origin}${localizedPath("/oscars/compare", locale)}?${query}`;
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
    } catch {
      // The browser can refuse the clipboard; nothing else depends on it.
    }
  }

  return (
    <section className="flex flex-wrap items-center gap-3 rounded-xl p-5 surface-tile">
      <div className="flex min-w-48 flex-1 flex-col gap-1">
        <h2 className="font-medium">{text.share}</h2>
        <p className="text-sm text-pretty text-muted-foreground">{text.shareHint}</p>
      </div>
      <Button variant="secondary" onClick={() => void copy()}>
        {copied ? <Check /> : <Copy />}
        {copied ? text.copied : text.copyLink}
      </Button>
    </section>
  );
}
