import { useEffect } from "react";

import { useMessages } from "@/i18n/client";
import { format } from "@/i18n/format";
import { LocaleLink } from "@/i18n/link";
import { textLinkClass } from "@ivanlewin/ui/text-link";

import { rememberName } from "./my-name";

/** Whose ballot this is, and a link to open another. */
export function BallotHeader({ name }: { name: string }) {
  const text = useMessages().oscars;
  // The name form and the compare page start from the last ballot opened in this browser.
  useEffect(() => rememberName(name), [name]);

  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
      <h2 className="text-lg font-semibold">{format(text.ballotOf, { name })}</h2>
      <LocaleLink href="/oscars" className={`text-sm ${textLinkClass}`}>
        {text.changeName}
      </LocaleLink>
    </div>
  );
}
