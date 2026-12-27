"use client";

import { useEffect, useState } from "react";

import { Gauge } from "@ivanlewin/ui/icons";

type Reading =
  | { status: "waiting" }
  | { status: "speed"; kmh: number }
  | { status: "error"; message: string };

/** Watches the device's position and shows its speed. GPS reports no speed until it moves. */
export function Speedometer() {
  const [reading, setReading] = useState<Reading>({ status: "waiting" });

  useEffect(() => {
    if (!("geolocation" in navigator)) {
      // The browser's support is only known on the client, after hydration.
      // oxlint-disable-next-line react/set-state-in-effect
      setReading({ status: "error", message: "This browser can't share your location." });
      return;
    }
    const watchId = navigator.geolocation.watchPosition(
      ({ coords }) => {
        setReading(
          coords.speed === null
            ? { status: "waiting" }
            : { status: "speed", kmh: Math.round(coords.speed * 36) / 10 },
        );
      },
      (error) => setReading({ status: "error", message: error.message }),
      { enableHighAccuracy: true, maximumAge: 0 },
    );
    return () => navigator.geolocation.clearWatch(watchId);
  }, []);

  return (
    <section className="flex w-full max-w-sm flex-col gap-6 rounded-2xl p-6 surface-tile">
      <div className="flex items-center justify-between">
        <h1 className="text-sm font-medium">Speedometer</h1>
        <Gauge className="size-5 text-muted-foreground" />
      </div>
      {/* The same height in every state, so that nothing moves when the first reading arrives. */}
      <div
        className="flex h-24 flex-col items-center justify-center text-center"
        aria-live="polite"
      >
        {reading.status === "speed" ? (
          <>
            <p className="text-6xl font-semibold tabular-nums">{reading.kmh.toFixed(1)}</p>
            <p className="text-muted-foreground">km/h</p>
          </>
        ) : reading.status === "error" ? (
          <p className="text-sm text-destructive">{reading.message}</p>
        ) : (
          <p className="text-sm text-muted-foreground">Waiting for your location</p>
        )}
      </div>
    </section>
  );
}
