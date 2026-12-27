import { Button as ButtonPrimitive } from "@base-ui/react/button";

import { cn, variants, type VariantProps } from "./utils";

const GHOST =
  "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground data-popup-open:bg-muted data-popup-open:text-foreground";

/**
 * The classes of a `Button`, for an element styled as one (a `Link`). Optical padding: the side
 * with an icon gets 2px less, because an icon carries less visual weight than a run of text.
 */
export const buttonVariants = variants(
  "group/button relative inline-flex shrink-0 touch-manipulation items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition duration-hover ease-out select-none focus-ring active:not-aria-haspopup:scale-96 motion-reduce:transition-none motion-reduce:active:not-aria-haspopup:scale-100 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive-ring [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-button-primary text-button-primary-foreground hover:bg-button-primary-hover",
        secondary:
          "bg-secondary text-foreground hover:bg-secondary-hover aria-expanded:bg-secondary-hover",
        ghost: GHOST,
        muted: `text-muted-foreground ${GHOST}`,
        link: "text-foreground underline-offset-4 hover:underline",
      },
      size: {
        default:
          "h-9 gap-1.5 px-3 has-[>svg:first-child]:ps-2.5 has-[>svg:last-child]:pe-2.5 pointer-coarse:before:absolute pointer-coarse:before:inset-x-0 pointer-coarse:before:-inset-y-1",
        sm: "h-8 gap-1 rounded-md px-3 text-compact has-[>svg:first-child]:ps-2 has-[>svg:last-child]:pe-2 pointer-coarse:before:absolute pointer-coarse:before:inset-x-0 pointer-coarse:before:-inset-y-1.5",
        lg: "h-10 gap-1.5 px-4 has-[>svg:first-child]:ps-3 has-[>svg:last-child]:pe-3",
        icon: "size-9 pointer-coarse:before:absolute pointer-coarse:before:-inset-1",
        "icon-sm":
          "size-8 rounded-md before:absolute before:-inset-1 pointer-coarse:before:-inset-1.5",
      },
    },
    defaults: { variant: "default", size: "default" },
    // An inline link sits in running text, so no size adds height or padding to it.
    compound: [{ variant: "link", className: "h-auto p-0" }],
  },
);

export type ButtonProps = Omit<ButtonPrimitive.Props, "className"> &
  VariantProps<typeof buttonVariants> & { className?: string };

/**
 * A button. Its look comes from `variant` and `size`; `className` only places it. To render
 * another element (a link) with a button's behavior, pass it as `render`.
 */
export function Button({ className, variant, size, nativeButton, render, ...props }: ButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      nativeButton={nativeButton ?? render === undefined}
      render={render}
      {...props}
    />
  );
}
