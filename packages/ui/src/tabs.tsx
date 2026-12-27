"use client";

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import type { ComponentProps } from "react";

import { segmentItemClass, segmentTrackClass } from "./segmented-control";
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
      className={cn(segmentTrackClass, className)}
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
      className={cn(segmentItemClass, className)}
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
