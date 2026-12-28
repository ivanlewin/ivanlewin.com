"use client";

import { useState, useCallback } from "react";
import useSWR from "swr";
import type { MetarEntry } from "@/app/api/metar/route";
import { MetarCard } from "./metar-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

interface MetarResponse {
  entries: MetarEntry[];
  fetchedAt: string;
}

const PRESETS: { label: string; codes: string[] }[] = [
  { label: "Buenos Aires", codes: ["SABE", "SAEZ", "SADF", "SADP", "SADM"] },
  { label: "Córdoba", codes: ["SACO", "SAOC"] },
  { label: "Mendoza", codes: ["SAME"] },
  { label: "Rosario", codes: ["SAAR"] },
  { label: "Bariloche", codes: ["SAZS"] },
  { label: "Ushuaia", codes: ["SAWH"] },
];

const DEFAULT_CODES = PRESETS[0].codes;

const fetcher = (url: string) =>
  fetch(url).then((r) => {
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return r.json() as Promise<MetarResponse>;
  });

export function MetarDashboard() {
  const [activeCodes, setActiveCodes] = useState<string[]>(DEFAULT_CODES);
  const [inputValue, setInputValue] = useState(DEFAULT_CODES.join(", "));
  const [refreshKey, setRefreshKey] = useState(0);

  const apiUrl = `/api/metar?codes=${activeCodes.join(",")}&_k=${refreshKey}`;

  const { data, error, isLoading, isValidating } = useSWR<MetarResponse>(apiUrl, fetcher, {
    refreshInterval: 0,
    revalidateOnFocus: false,
  });

  const handleApply = useCallback(() => {
    const codes = inputValue
      .split(/[\s,]+/)
      .map((c) => c.trim().toUpperCase())
      .filter((c) => /^[A-Z]{4}$/.test(c));
    if (codes.length > 0) {
      setActiveCodes(codes);
      setRefreshKey((k) => k + 1);
    }
  }, [inputValue]);

  const handlePreset = (codes: string[]) => {
    setActiveCodes(codes);
    setInputValue(codes.join(", "));
    setRefreshKey((k) => k + 1);
  };

  const handleRefresh = () => setRefreshKey((k) => k + 1);

  const fetchedAt = data?.fetchedAt
    ? new Date(data.fetchedAt).toLocaleTimeString("es-AR", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        timeZone: "UTC",
        timeZoneName: "short",
      })
    : null;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <svg
              width="28"
              height="28"
              viewBox="0 0 28 28"
              fill="none"
              aria-hidden="true"
              className="text-primary shrink-0"
            >
              <circle
                cx="14"
                cy="14"
                r="12"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeOpacity="0.3"
              />
              <circle
                cx="14"
                cy="14"
                r="7"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeOpacity="0.6"
              />
              <line
                x1="14"
                y1="2"
                x2="14"
                y2="6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <line
                x1="14"
                y1="22"
                x2="14"
                y2="26"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <line
                x1="2"
                y1="14"
                x2="6"
                y2="14"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <line
                x1="22"
                y1="14"
                x2="26"
                y2="14"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="14" cy="14" r="2" fill="currentColor" />
            </svg>
            <div>
              <h1 className="text-base font-bold text-foreground leading-tight tracking-tight">
                METAR
              </h1>
              <p className="text-[11px] text-muted-foreground leading-none">
                Servicio Meteorológico Nacional
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {fetchedAt && (
              <span className="text-[11px] text-muted-foreground font-mono hidden sm:block">
                Updated {fetchedAt}
              </span>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={handleRefresh}
              disabled={isLoading || isValidating}
              className="gap-1.5"
            >
              {isLoading || isValidating ? (
                <Spinner className="size-3.5" />
              ) : (
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path
                    d="M1 7a6 6 0 1 0 1.1-3.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <polyline
                    points="1,2 1,7 6,7"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
              Refresh
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto w-full px-4 py-6 flex flex-col gap-6">
        {/* Search + presets */}
        <section className="flex flex-col gap-3">
          <div className="flex gap-2">
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleApply()}
              placeholder="ICAO codes, e.g. SABE, SAEZ, SACO"
              className="font-mono"
              aria-label="Airport ICAO codes"
            />
            <Button onClick={handleApply} disabled={isLoading || isValidating}>
              Search
            </Button>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Preset regions">
            {PRESETS.map((p) => {
              const isActive =
                p.codes.length === activeCodes.length &&
                p.codes.every((c) => activeCodes.includes(c));
              return (
                <button
                  key={p.label}
                  onClick={() => handlePreset(p.codes)}
                  className={cn(
                    "rounded-md border px-3 py-1 text-xs font-medium transition-colors",
                    isActive
                      ? "border-primary bg-primary/15 text-primary"
                      : "border-border text-muted-foreground hover:text-foreground hover:border-foreground/30",
                  )}
                >
                  {p.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* Content */}
        {isLoading && (
          <div className="flex flex-col items-center justify-center py-24 gap-3 text-muted-foreground">
            <Spinner className="size-6" />
            <span className="text-sm">Fetching from SMN&hellip;</span>
          </div>
        )}

        {error && !isLoading && (
          <div className="rounded-xl border border-destructive/40 bg-destructive/10 text-destructive px-6 py-5 text-sm">
            <p className="font-semibold">Failed to fetch METAR data</p>
            <p className="text-xs mt-1 opacity-80">{error.message}</p>
          </div>
        )}

        {data && !isLoading && (
          <>
            {data.entries.length === 0 ? (
              <div className="rounded-xl border border-border bg-card px-6 py-12 text-center text-muted-foreground text-sm">
                No results returned. Check that the ICAO codes are valid Argentine airports.
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {data.entries.map((entry, i) => (
                  <MetarCard key={`${entry.icao}-${i}`} entry={entry} />
                ))}
              </div>
            )}
          </>
        )}
      </main>

      <footer className="mt-auto border-t border-border py-4 px-4">
        <p className="text-center text-[11px] text-muted-foreground">
          Data sourced from{" "}
          <a
            href="https://www.smn.gob.ar"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-foreground transition-colors"
          >
            Servicio Meteorológico Nacional
          </a>
          {" — "}For aviation use only. Verify with official sources.
        </p>
      </footer>
    </div>
  );
}
