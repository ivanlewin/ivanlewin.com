import type { ComponentProps } from "react";

import { cn, variants, type VariantProps } from "./utils";

const FIELD_BASE =
  "w-full min-w-0 rounded-md border border-input bg-field text-base transition duration-hover ease-out outline-none placeholder:text-muted-foreground focus-ring disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive-ring md:text-sm pointer-coarse:text-base";

export const inputVariants = variants(`h-9 px-3 py-1 ${FIELD_BASE} [&[type=number]]:tabular-nums`, {
  variants: {
    variant: {
      default: "",
      // Ids, keys, secrets: text a person compares character by character.
      mono: "font-mono",
    },
  },
  defaults: { variant: "default" },
});

export function Input({
  className,
  variant,
  ...props
}: ComponentProps<"input"> & VariantProps<typeof inputVariants>) {
  return (
    <input data-slot="input" className={cn(inputVariants({ variant }), className)} {...props} />
  );
}

export const textareaVariants = variants(
  `field-sizing-content min-h-16 max-w-full resize-none px-3 py-2.5 wrap-anywhere ${FIELD_BASE}`,
  {
    variants: { variant: { default: "", mono: "font-mono" } },
    defaults: { variant: "default" },
  },
);

/** Grows with its text (`field-sizing: content`); `className` can cap it with a max height. */
export function Textarea({
  className,
  variant,
  ...props
}: ComponentProps<"textarea"> & VariantProps<typeof textareaVariants>) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(textareaVariants({ variant }), className)}
      {...props}
    />
  );
}
