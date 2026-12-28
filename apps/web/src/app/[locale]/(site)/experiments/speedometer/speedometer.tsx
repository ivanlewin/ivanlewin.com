"use client";

import { useEffect, useState } from "react";

import { useMessages } from "@/i18n/client";

type Reading =
  | { status: "waiting" }
  | { status: "speed"; kmh: number }
  | { status: "error"; problem: "unsupported" | "denied" | "unavailable" };

const PERMISSION_DENIED = 1;

/** Watches the device's position and shows its speed. GPS reports no speed until it moves. */
export function Speedometer() {
  const { speedometer: text } = useMessages().experiments;
  const [reading, setReading] = useState<Reading>({ status: "waiting" });

  useEffect(() => {
    if (!("geolocation" in navigator)) {
      // The browser's support is only known on the client, after hydration.
      // oxlint-disable-next-line react/set-state-in-effect
      setReading({ status: "error", problem: "unsupported" });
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
      (error) =>
        setReading({
          status: "error",
          problem: error.code === PERMISSION_DENIED ? "denied" : "unavailable",
        }),
      { enableHighAccuracy: true, maximumAge: 0 },
    );
    return () => navigator.geolocation.clearWatch(watchId);
  }, []);

  return (
    // The same height in every state, so that nothing moves when the first reading arrives.
    <section
      className="flex h-48 flex-col items-center justify-center rounded-2xl p-6 text-center surface-tile"
      aria-live="polite"
    >
      {reading.status === "speed" ? (
        <>
          <p className="text-6xl font-semibold tabular-nums">{reading.kmh.toFixed(1)}</p>
          <p className="text-muted-foreground">{text.unit}</p>
        </>
      ) : reading.status === "error" ? (
        <p className="text-sm text-destructive">{text[reading.problem]}</p>
      ) : (
        <p className="text-sm text-muted-foreground">{text.waiting}</p>
      )}
    </section>
  );
}
