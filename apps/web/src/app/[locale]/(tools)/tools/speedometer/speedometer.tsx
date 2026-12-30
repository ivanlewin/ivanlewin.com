"use client";

import { useEffect, useState } from "react";

import { useMessages } from "@/i18n/client";
import { SegmentedControl } from "@ivanlewin/ui/segmented-control";

import { PER_METRE_PER_SECOND, UNITS, useSpeedUnit } from "./speed-unit";

type Reading =
  | { status: "waiting" }
  /** Metres per second, as GPS reports it. */
  | { status: "speed"; metresPerSecond: number }
  | { status: "error"; problem: "unsupported" | "denied" | "unavailable" };

const PERMISSION_DENIED = 1;

/**
 * Watches the device's position and shows its speed, in the unit the visitor picks. GPS reports no
 * speed until it moves.
 */
export function Speedometer() {
  const text = useMessages().speedometer;
  const [reading, setReading] = useState<Reading>({ status: "waiting" });
  const { unit, setUnit } = useSpeedUnit();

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
            : { status: "speed", metresPerSecond: coords.speed },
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
    <div className="flex flex-col items-center gap-4">
      {/* The same height in every state, so that nothing moves when the first reading arrives. */}
      <section
        className="flex h-48 w-full flex-col items-center justify-center rounded-2xl p-6 text-center surface-tile"
        aria-live="polite"
      >
        {reading.status === "speed" ? (
          <>
            <p className="text-6xl font-semibold tabular-nums">
              {(reading.metresPerSecond * PER_METRE_PER_SECOND[unit]).toFixed(1)}
            </p>
            <p className="text-muted-foreground">{text.units[unit]}</p>
          </>
        ) : reading.status === "error" ? (
          <p className="text-sm text-destructive">{text[reading.problem]}</p>
        ) : (
          <p className="text-sm text-muted-foreground">{text.waiting}</p>
        )}
      </section>
      <SegmentedControl
        aria-label={text.units.label}
        value={unit}
        onValueChange={setUnit}
        options={UNITS.map((value) => ({ value, label: text.units[value] }))}
      />
    </div>
  );
}
