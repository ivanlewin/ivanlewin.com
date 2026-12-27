"use client";

import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";
import type { ReactNode } from "react";

import { cn } from "./utils";

/** Lays its options in a row that wraps. */
export function RadioGroup<Value>({
  className,
  ...props
}: Omit<RadioGroupPrimitive.Props<Value>, "className"> & { className?: string }) {
  return (
    <RadioGroupPrimitive
      data-slot="radio-group"
      className={cn("flex flex-wrap items-center gap-x-5 gap-y-2", className)}
      {...props}
    />
  );
}

/** One radio. Inside a `<label>` the whole label selects it; `RadioOption` does that for you. */
export function RadioGroupItem<Value>({
  className,
  ...props
}: Omit<RadioPrimitive.Root.Props<Value>, "className"> & { className?: string }) {
  return (
    <RadioPrimitive.Root
      data-slot="radio-group-item"
      className={cn(
        "inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-full border border-input bg-field shadow-xs transition-colors duration-hover ease-out focus-ring motion-reduce:transition-none data-checked:border-primary data-checked:bg-primary data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <RadioPrimitive.Indicator className="size-1.5 rounded-full bg-primary-foreground" />
    </RadioPrimitive.Root>
  );
}

/** A radio with its label; the whole label is the hit area. */
export function RadioOption<Value>({ value, children }: { value: Value; children: ReactNode }) {
  return (
    <label className="flex cursor-pointer items-center gap-2 text-sm select-none">
      <RadioGroupItem value={value} />
      {children}
    </label>
  );
}
