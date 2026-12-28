"use client";

import { ExternalLink } from "@ivanlewin/ui/external-link";

import { useShownIds } from "./shown-ids";

/** The credit for the data: aviationweather.gov's own METAR page, with the airports shown here. */
export function SourceLink() {
  const ids = useShownIds();
  return (
    <ExternalLink
      href={`https://aviationweather.gov/data/metar/?ids=${encodeURIComponent(ids.join(","))}`}
    >
      aviationweather.gov
    </ExternalLink>
  );
}
