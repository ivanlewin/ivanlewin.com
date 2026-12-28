import { useId, type ComponentProps, type ReactNode } from "react";

import { cn } from "./utils";

// A form field: a label (with an optional one-line hint), the control, and its error. With
// `htmlFor` the label names one input, which spreads `fieldControlProps` to be described by the
// hint and the error. Without it the field is a group that its label names, for a control that is
// itself several (a radio group).
//
// A field has two rows: the label with its hint, then the control with its error. In a grid the
// field takes two of the grid's rows (subgrid), so the controls in one row line up when only some
// fields have a hint. Outside a grid the two rows simply stack.

function fieldIds(base: string) {
  return { label: `${base}-label`, hint: `${base}-hint`, error: `${base}-error` };
}

function describedBy(base: string, hint?: string, error?: string | null) {
  const ids = fieldIds(base);
  return [hint ? ids.hint : null, error ? ids.error : null].filter(Boolean).join(" ") || undefined;
}

/** What a field's input spreads, so that the field's hint and error describe it. */
export function fieldControlProps(
  htmlFor: string,
  { hint, error }: { hint?: string; error?: string | null },
) {
  return {
    "aria-describedby": describedBy(htmlFor, hint, error),
    "aria-invalid": error ? true : undefined,
  } as const;
}

export function Field({
  label,
  htmlFor,
  hint,
  error,
  className,
  children,
}: {
  label: ReactNode;
  /** The input this field labels. Omit it when the control is a group of several. */
  htmlFor?: string;
  /** One line under the label. */
  hint?: string;
  /** Shown under the control; `fieldControlProps` marks the input invalid. */
  error?: string | null;
  className?: string;
  children?: ReactNode;
}) {
  const own = useId();
  const base = htmlFor ?? own;
  const ids = fieldIds(base);
  const group = !htmlFor;
  const labelClass = "text-sm font-medium text-foreground";

  return (
    <div
      data-slot="field"
      role={group ? "group" : undefined}
      aria-labelledby={group ? ids.label : undefined}
      aria-describedby={group ? describedBy(base, hint, error) : undefined}
      className={cn("row-span-2 grid min-w-0 grid-rows-subgrid gap-2", className)}
    >
      <div className="flex min-w-0 flex-col gap-0.5">
        {htmlFor ? (
          <label id={ids.label} htmlFor={htmlFor} className={labelClass}>
            {label}
          </label>
        ) : (
          <span id={ids.label} className={labelClass}>
            {label}
          </span>
        )}
        {hint ? (
          <span id={ids.hint} className="text-xs text-pretty text-muted-foreground">
            {hint}
          </span>
        ) : null}
      </div>
      <div className="flex min-w-0 flex-col gap-2">
        {children}
        {error ? <FieldError id={ids.error}>{error}</FieldError> : null}
      </div>
    </div>
  );
}

/** A message about one field, under its control. */
export function FieldError({ className, ...props }: ComponentProps<"p">) {
  return <p role="alert" className={cn("text-xs text-destructive", className)} {...props} />;
}
