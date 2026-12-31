import { unstable_rethrow } from "next/navigation";

import type { Locale } from "@/i18n/config";
import { format } from "@/i18n/format";
import type { Messages } from "@/i18n/messages";
import { getActivityLastDay } from "@/utils/activity";
import { Footprints } from "@ivanlewin/ui/icons";

/**
 * My steps and distance in the last 24 hours, from my Fitbit, in the page's HTML. It looks like the Spotify song and the
 * Letterboxd film, but it is not a link: my steps have no public page. When Google Health does not
 * answer, the section does not show.
 */
export async function ActivityLastDay({
  locale,
  text,
}: {
  locale: Locale;
  text: Messages["home"]["activity"];
}) {
  const activity = await getActivityLastDay().catch((error: unknown) => {
    unstable_rethrow(error);
    console.error(error);
    return null;
  });
  if (activity === null) return null;

  const steps = format(text.steps, { count: new Intl.NumberFormat(locale).format(activity.steps) });
  const distance = new Intl.NumberFormat(locale, {
    style: "unit",
    unit: "kilometer",
    maximumFractionDigits: 1,
  }).format(activity.distance / 1000);

  return (
    <section
      aria-label={text.label}
      className="row-span-2 grid min-w-0 grid-cols-1 grid-rows-subgrid gap-3 md:col-span-2"
    >
      <h2 className="text-sm text-muted-foreground">{text.lastDay}</h2>
      <div className="flex items-center gap-4 rounded-xl p-3 pe-5 surface-tile">
        <span className="flex size-14 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
          <Footprints className="size-6" />
        </span>
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          {/* On a narrow screen the line breaks between the two numbers, never inside one. */}
          <span className="font-medium tabular-nums">
            <span className="whitespace-nowrap">{steps}</span>
            <span aria-hidden> · </span>
            <span className="sr-only">, </span>
            <span className="whitespace-nowrap">{distance}</span>
          </span>
          <span className="text-sm text-muted-foreground">{text.source}</span>
        </span>
      </div>
    </section>
  );
}
