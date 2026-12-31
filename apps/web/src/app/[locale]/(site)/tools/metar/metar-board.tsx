"use client";

import { useEffect, useEffectEvent, useRef, useState, type FormEvent } from "react";

import { useLocale, useMessages } from "@/i18n/client";
import { format } from "@/i18n/format";
import { Button } from "@ivanlewin/ui/button";
import { RefreshCw } from "@ivanlewin/ui/icons";
import { Input } from "@ivanlewin/ui/input";

import { formatUtc } from "./format";
import { setShownIds, useShownIds } from "./shown-ids";
import { StationCard } from "./station-card";
import { DEFAULT_IDS, PRESETS, parseIds, sameIds, type Weather } from "./stations";

/** The page refreshes its reports this often while it is visible. */
const REFRESH_EVERY_MS = 5 * 60 * 1000;

/**
 * The airports, their reports and the controls. The page comes with the default airports' reports;
 * other airports and refreshes come from /tools/metar/reports. The codes stay in the URL (?ids=), so a
 * link opens the same airports.
 */
export function MetarBoard({ initial }: { initial: Weather | null }) {
  const text = useMessages().metar;
  const locale = useLocale();
  const ids = useShownIds();
  const [draft, setDraft] = useState(DEFAULT_IDS.join(", "));
  const [weather, setWeather] = useState(initial);
  const [status, setStatus] = useState<"ready" | "loading" | "error">(
    initial ? "ready" : "loading",
  );
  // Only the latest request may show its answer.
  const latest = useRef(0);

  async function load(next: string[]) {
    const request = ++latest.current;
    setStatus("loading");
    try {
      const response = await fetch(`/tools/metar/reports?ids=${next.join(",")}`);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = (await response.json()) as Weather;
      if (request !== latest.current) return;
      setWeather(data);
      setStatus("ready");
    } catch {
      if (request === latest.current) setStatus("error");
    }
  }

  function show(next: string[]) {
    setShownIds(next);
    setDraft(next.join(", "));
    const query = sameIds(next, DEFAULT_IDS) ? location.pathname : `?ids=${next.join(",")}`;
    history.replaceState(null, "", query);
    void load(next);
  }

  // A link with ?ids= opens those airports. The URL is known only in the browser.
  const start = useEffectEvent(() => {
    const fromUrl = parseIds(new URLSearchParams(location.search).get("ids") ?? "");
    if (fromUrl.length > 0 && !sameIds(fromUrl, DEFAULT_IDS)) {
      setShownIds(fromUrl);
      setDraft(fromUrl.join(", "));
      void load(fromUrl);
    } else {
      // The store outlives the page: a visit before this one can have left other airports in it.
      setShownIds(DEFAULT_IDS);
      if (!initial) void load(DEFAULT_IDS);
    }
  });
  // oxlint-disable-next-line react/set-state-in-effect -- the URL is read once, after hydration
  useEffect(() => start(), []);

  const refresh = useEffectEvent(() => {
    if (document.visibilityState === "visible") void load(ids);
  });
  useEffect(() => {
    const timer = setInterval(refresh, REFRESH_EVERY_MS);
    return () => clearInterval(timer);
  }, []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = parseIds(draft);
    if (next.length > 0) show(next);
  }

  const invalid = draft.trim() !== "" && parseIds(draft).length === 0;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <form onSubmit={submit} className="flex gap-2">
          <Input
            variant="mono"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder={text.placeholder}
            aria-label={text.airports}
            aria-invalid={invalid || undefined}
            autoCapitalize="characters"
            spellCheck={false}
          />
          <Button type="submit" variant="secondary">
            {text.load}
          </Button>
        </form>
        {invalid ? <p className="text-sm text-destructive">{text.invalid}</p> : null}
        <fieldset className="flex flex-wrap gap-1">
          <legend className="sr-only">{text.presets}</legend>
          {PRESETS.map((preset) => (
            <Button
              key={preset.label}
              variant="muted"
              size="sm"
              aria-pressed={sameIds(preset.ids, ids)}
              className="aria-pressed:bg-muted aria-pressed:text-foreground"
              onClick={() => show(preset.ids)}
            >
              {preset.label}
            </Button>
          ))}
        </fieldset>
      </div>

      <div className="flex min-h-8 items-center justify-between gap-4 text-sm text-muted-foreground">
        <p aria-live="polite">
          {status === "error" ? (
            <span className="text-destructive">{text.error}</span>
          ) : status === "loading" ? (
            text.loading
          ) : weather ? (
            <time suppressHydrationWarning>
              {format(text.updated, {
                time: formatUtc(Date.parse(weather.fetchedAt) / 1000, locale),
              })}
            </time>
          ) : null}
        </p>
        <Button
          variant="muted"
          size="sm"
          onClick={() => void load(ids)}
          disabled={status === "loading"}
        >
          <RefreshCw className={status === "loading" ? "motion-safe:animate-spin" : ""} />
          {status === "error" ? text.retry : text.refresh}
        </Button>
      </div>

      {weather ? (
        <div
          aria-busy={status === "loading"}
          className="flex flex-col gap-4 transition-opacity duration-fast aria-busy:opacity-60"
        >
          {weather.stations.map((station) => (
            <StationCard key={station.id} station={station} />
          ))}
        </div>
      ) : null}
    </div>
  );
}
