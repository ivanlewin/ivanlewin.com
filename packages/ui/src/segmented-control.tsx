"use client";

import { Toggle } from "@base-ui/react/toggle";
import { ToggleGroup } from "@base-ui/react/toggle-group";
import type { ReactNode } from "react";

import { cn } from "./utils";

// A segmented control: a track with the chosen option raised. It looks like `TabsList`, but it
// sets a value (a filter, a unit) and shows no panel. A press never clears the choice; `null` shows
// no option chosen, for a value set elsewhere (a custom amount).

/** The track. Shared with `TabsList`. */
export const segmentTrackClass =
  "inline-flex h-10 w-fit max-w-full shrink-0 items-center gap-1 overflow-x-auto rounded-lg bg-muted p-1 text-muted-foreground";

/** An option. Shared with `TabsTab`: Tabs marks the active tab `data-active`, Toggle `data-pressed`. */
export const segmentItemClass = cn(
  "relative inline-flex h-8 cursor-default items-center justify-center gap-1.5 rounded-md px-3.5 text-sm font-medium whitespace-nowrap text-muted-foreground transition-colors duration-hover ease-out outline-none hover:text-foreground focus-ring-inset disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none",
  "data-active:bg-background data-active:text-foreground data-active:shadow-xs data-pressed:bg-background data-pressed:text-foreground data-pressed:shadow-xs",
  "pointer-coarse:before:absolute pointer-coarse:before:inset-x-0 pointer-coarse:before:-inset-y-1.5",
);

export function SegmentedControl<T extends string>({
  value,
  onValueChange,
  options,
  className,
  ...props
}: {
  value: T | null;
  onValueChange: (value: T) => void;
  options: readonly { value: T; label: ReactNode }[];
  className?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
}) {
  return (
    <ToggleGroup
      value={value === null ? [] : [value]}
      // A second press on the chosen option empties the group; the choice stays.
      onValueChange={(next) => {
        const chosen = options.find((option) => option.value === next[0]);
        if (chosen) onValueChange(chosen.value);
      }}
      className={cn(segmentTrackClass, className)}
      {...props}
    >
      {options.map((option) => (
        <Toggle key={option.value} value={option.value} className={segmentItemClass}>
          {option.label}
        </Toggle>
      ))}
    </ToggleGroup>
  );
}
