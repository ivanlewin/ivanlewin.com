import type { ComponentProps } from "react";

import { ExternalLink as ExternalLinkIcon } from "./icons";
import { textLinkClass } from "./text-link";
import { cn } from "./utils";

/**
 * A link to another site, in running text: a text link that opens in a new tab, with an arrow out
 * of a box after it. A word joiner keeps the arrow on the line of the last word.
 */
export function ExternalLink({
  className,
  children,
  ...props
}: Omit<ComponentProps<"a">, "target" | "rel">) {
  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
      className={cn(textLinkClass, className)}
      {...props}
    >
      {children}
      <span className="whitespace-nowrap">
        {"\u2060"}
        <ExternalLinkIcon className="ms-1 inline size-[0.8em] align-[-0.05em] text-muted-foreground" />
      </span>
    </a>
  );
}
