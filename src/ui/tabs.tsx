"use client";

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import type { ComponentProps } from "react";

import { cn } from "./utils";

// Tabs on Base UI's Tabs, drawn as a segmented control: a track with the active tab raised. For
// switching a view or a way to enter the same thing (a form or JSON).

type WithClassName<T> = Omit<T, "className"> & { className?: string };

export function Tabs({
  className,
  ...props
}: WithClassName<ComponentProps<typeof TabsPrimitive.Root>>) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      className={cn("flex flex-col gap-4", className)}
      {...props}
    />
  );
}

export function TabsList({
  className,
  ...props
}: WithClassName<ComponentProps<typeof TabsPrimitive.List>>) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      className={cn(
        "inline-flex h-10 w-fit max-w-full shrink-0 items-center gap-1 overflow-x-auto rounded-lg bg-muted p-1 text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

/** The focus ring is inset: the track scrolls, so a ring outside the tab would be clipped. */
export function TabsTab({
  className,
  ...props
}: WithClassName<ComponentProps<typeof TabsPrimitive.Tab>>) {
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-tab"
      className={cn(
        "relative inline-flex h-8 cursor-default items-center justify-center gap-1.5 rounded-md px-3.5 text-sm font-medium whitespace-nowrap text-muted-foreground transition-colors duration-hover ease-out outline-none hover:text-foreground focus-ring-inset disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none",
        "data-active:bg-background data-active:text-foreground data-active:shadow-xs",
        "pointer-coarse:before:absolute pointer-coarse:before:inset-x-0 pointer-coarse:before:-inset-y-1.5",
        className,
      )}
      {...props}
    />
  );
}

/** Kept out of the tab order: a panel holds its own focusable controls. */
export function TabsPanel({
  className,
  tabIndex = -1,
  ...props
}: WithClassName<ComponentProps<typeof TabsPrimitive.Panel>>) {
  return (
    <TabsPrimitive.Panel
      data-slot="tabs-panel"
      tabIndex={tabIndex}
      className={cn("flex flex-col gap-4 outline-none", className)}
      {...props}
    />
  );
}
