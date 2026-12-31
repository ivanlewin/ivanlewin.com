import { unstable_rethrow } from "next/navigation";

import type { Locale } from "@/i18n/config";
import { format } from "@/i18n/format";
import type { Messages } from "@/i18n/messages";
import { getStepsLastDay } from "@/utils/steps";
import { Footprints } from "@ivanlewin/ui/icons";

/**
 * My steps in the last 24 hours, from my Fitbit, in the page's HTML. It looks like the Spotify song and the
 * Letterboxd film, but it is not a link: my steps have no public page. When Google Health does not
 * answer, the section does not show.
 */
export async function StepsLastDay({
  locale,
  text,
}: {
  locale: Locale;
  text: Messages["home"]["steps"];
}) {
  const steps = await getStepsLastDay().catch((error: unknown) => {
    unstable_rethrow(error);
    console.error(error);
    return null;
  });
  if (steps === null) return null;

  return (
    <section aria-label={text.label} className="flex flex-col gap-3">
      <h2 className="text-sm text-muted-foreground">{text.lastDay}</h2>
      <div className="flex items-center gap-4 rounded-xl p-3 pe-5 surface-tile">
        <span className="flex size-14 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
          <Footprints className="size-6" />
        </span>
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="truncate font-medium tabular-nums">
            {format(text.count, { count: new Intl.NumberFormat(locale).format(steps) })}
          </span>
          <span className="truncate text-sm text-muted-foreground">{text.source}</span>
        </span>
      </div>
    </section>
  );
}
