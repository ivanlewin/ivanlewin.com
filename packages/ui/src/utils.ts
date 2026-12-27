import { extendTailwindMerge } from "tailwind-merge";

// Without this, `text-compact` (a size) would replace a text color and leave the old size in place.
const twMerge = extendTailwindMerge({ extend: { theme: { text: ["compact"] } } });

export type ClassValue = string | number | bigint | boolean | null | undefined | ClassValue[];

/** Joins the truthy class names, flattening arrays. A local replacement for `clsx`. */
export function cx(...inputs: ClassValue[]): string {
  let out = "";
  for (const input of inputs) {
    if (!input || input === true) continue;
    const value = Array.isArray(input) ? cx(...input) : String(input);
    if (value) out = out ? `${out} ${value}` : value;
  }
  return out;
}

/** Joins class names, and a later Tailwind class wins over an earlier one of the same kind. */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(cx(inputs));
}

type VariantMap = Record<string, Record<string, string>>;

type Selection<V extends VariantMap> = { [K in keyof V]?: keyof V[K] | null };

type Compound<V extends VariantMap> = {
  [K in keyof V]?: keyof V[K] | Array<keyof V[K]>;
} & { className: string };

/** The props of a `variants()` function, for a component's prop type. */
export type VariantProps<F extends (...args: never[]) => string> = Omit<
  NonNullable<Parameters<F>[0]>,
  "className"
>;

/**
 * Class names from named variants: a local replacement for `class-variance-authority`.
 * `defaults` fills a variant that a caller does not set; a `compound` entry adds its classes
 * when every variant it names matches (a value or one of a list).
 */
export function variants<V extends VariantMap>(
  base: string,
  config: {
    variants: V;
    defaults?: Selection<V>;
    compound?: Compound<V>[];
  },
) {
  return (props: Selection<V> & { className?: ClassValue } = {}): string => {
    const { className, ...selected } = props;
    const chosen: Record<string, unknown> = {};
    for (const key of Object.keys(config.variants)) {
      chosen[key] = (selected as Record<string, unknown>)[key] ?? config.defaults?.[key];
    }

    const classes: ClassValue[] = [base];
    for (const [key, options] of Object.entries(config.variants)) {
      const value = chosen[key];
      if (value !== undefined && value !== null) classes.push(options[String(value)]);
    }
    for (const { className: extra, ...when } of config.compound ?? []) {
      const matches = Object.entries(when).every(([key, expected]) =>
        Array.isArray(expected) ? expected.includes(chosen[key]) : expected === chosen[key],
      );
      if (matches) classes.push(extra);
    }
    classes.push(className);
    return cn(classes);
  };
}
