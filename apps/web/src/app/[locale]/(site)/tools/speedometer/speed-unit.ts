import { useSyncExternalStore } from "react";

// The unit the speedometer shows, kept in this browser. The server knows none, so it renders km/h.

export const UNITS = ["kmh", "mph", "ms", "kt"] as const;
export type SpeedUnit = (typeof UNITS)[number];

/** Metres per second (what GPS reports) to each unit. */
export const PER_METRE_PER_SECOND: Record<SpeedUnit, number> = {
  kmh: 3.6,
  mph: 3600 / 1609.344,
  ms: 1,
  kt: 3600 / 1852,
};

const STORAGE_KEY = "speed-unit";
const CHANGE_EVENT = "speedunit";

function read(): SpeedUnit {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return UNITS.find((unit) => unit === stored) ?? "kmh";
  } catch {
    return "kmh";
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

function setUnit(unit: SpeedUnit) {
  try {
    localStorage.setItem(STORAGE_KEY, unit);
  } catch {
    // Storage can be blocked; the speedometer then keeps km/h.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function useSpeedUnit(): { unit: SpeedUnit; setUnit: (unit: SpeedUnit) => void } {
  const unit = useSyncExternalStore(subscribe, read, () => "kmh" as const);
  return { unit, setUnit };
}
