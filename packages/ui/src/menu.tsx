"use client";

import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import type { ComponentProps } from "react";

import { Check } from "./icons";
import { cn } from "./utils";

// A dropdown menu on Base UI's Menu. The popup opens at once and fades out: a menu answers a press
// on a control the hand is still on, so any ramp from transparent reads as lag.

const ITEM =
  "relative flex cursor-default items-center gap-2.5 rounded-concentric px-3 py-1.5 text-start text-sm font-medium outline-none select-none focus-ring-inset data-highlighted:bg-muted data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4";

export const Menu = MenuPrimitive.Root;

/** Pass the control as `render` (a `Button`), so the trigger keeps the control's look. */
export const MenuTrigger = MenuPrimitive.Trigger;

export function MenuContent({
  className,
  children,
  align = "end",
  side = "bottom",
  sideOffset = 4,
  ...props
}: Omit<ComponentProps<typeof MenuPrimitive.Popup>, "className"> & {
  className?: string;
  align?: "start" | "center" | "end";
  side?: "top" | "bottom" | "left" | "right" | "inline-start" | "inline-end";
  sideOffset?: number;
}) {
  return (
    <MenuPrimitive.Portal>
      <MenuPrimitive.Positioner
        className="isolate z-50 outline-none"
        align={align}
        side={side}
        sideOffset={sideOffset}
      >
        <MenuPrimitive.Popup
          data-slot="menu-content"
          className={cn(
            "surface-popup max-h-(--available-height) min-w-40 origin-(--transform-origin) overflow-y-auto overscroll-contain rounded-(--radius) p-(--padding) outline-none [--padding:0.375rem] [--radius:var(--radius-xl)]",
            "transition-opacity duration-fast data-ending-style:opacity-0 motion-reduce:transition-none",
            className,
          )}
          {...props}
        >
          {children}
        </MenuPrimitive.Popup>
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  );
}

export function MenuItem({
  className,
  ...props
}: Omit<ComponentProps<typeof MenuPrimitive.Item>, "className"> & { className?: string }) {
  return <MenuPrimitive.Item data-slot="menu-item" className={cn(ITEM, className)} {...props} />;
}

/** A link in the menu; it renders an `<a>`. Pass `closeOnClick` when the link stays on the page. */
export function MenuLinkItem({
  className,
  ...props
}: Omit<ComponentProps<typeof MenuPrimitive.LinkItem>, "className"> & { className?: string }) {
  return (
    <MenuPrimitive.LinkItem data-slot="menu-link-item" className={cn(ITEM, className)} {...props} />
  );
}

/** A group label: sentence case, small and muted, never uppercase. */
export function MenuLabel({
  className,
  ...props
}: Omit<ComponentProps<typeof MenuPrimitive.GroupLabel>, "className"> & { className?: string }) {
  return (
    <MenuPrimitive.GroupLabel
      data-slot="menu-label"
      className={cn("px-3 pt-1.5 pb-1 text-xs font-medium text-muted-foreground", className)}
      {...props}
    />
  );
}

export const MenuRadioGroup = MenuPrimitive.RadioGroup;

/** One choice in a `MenuRadioGroup`; a check at its end marks the chosen one. */
export function MenuRadioItem({
  className,
  children,
  ...props
}: Omit<ComponentProps<typeof MenuPrimitive.RadioItem>, "className"> & { className?: string }) {
  return (
    <MenuPrimitive.RadioItem
      data-slot="menu-radio-item"
      className={cn(ITEM, "pe-9", className)}
      {...props}
    >
      {children}
      <MenuPrimitive.RadioItemIndicator className="absolute end-3 flex items-center">
        <Check />
      </MenuPrimitive.RadioItemIndicator>
    </MenuPrimitive.RadioItem>
  );
}

export function MenuSeparator({
  className,
  ...props
}: Omit<ComponentProps<typeof MenuPrimitive.Separator>, "className"> & { className?: string }) {
  return (
    <MenuPrimitive.Separator
      className={cn("-mx-(--padding) my-1.5 h-px bg-border", className)}
      {...props}
    />
  );
}
