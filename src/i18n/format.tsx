import { Fragment, type ReactNode } from "react";

/** Fills the `{name}` slots of a message with strings. */
export function format(message: string, values: Record<string, string | number>): string {
  return message.replaceAll(/\{(\w+)\}/gu, (slot, name: string) =>
    name in values ? String(values[name]) : slot,
  );
}

/** Fills the `{name}` slots of a message with elements, such as a link inside a sentence. */
export function formatRich(message: string, values: Record<string, ReactNode>): ReactNode[] {
  return message.split(/(\{\w+\})/u).map((part, index) => {
    const name = /^\{(\w+)\}$/u.exec(part)?.[1];
    // The parts of one fixed message never reorder, so the index is a stable key.
    // oxlint-disable-next-line react/no-array-index-key
    return <Fragment key={index}>{name && name in values ? values[name] : part}</Fragment>;
  });
}
