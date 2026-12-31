import type { ReactNode } from "react";

import { LocaleLink } from "@/i18n/link";
import { ArrowRight, ArrowUpRight } from "@ivanlewin/ui/icons";

const cardClass =
  "group flex items-center gap-4 rounded-xl px-5 py-4 surface-tile transition-colors duration-hover hover:bg-muted focus-ring";
const iconClass =
  "size-4 shrink-0 text-muted-foreground transition-colors duration-hover group-hover:text-foreground";

/**
 * A list of pages, one card each, as on /tools. The whole card is the link. An `external` card
 * links to another site (a full URL), opens in a new tab and has an arrow up and to the right.
 * `icon` shows that site's mark next to the arrow, and `label` names it for screen readers.
 */
export function LinkCards({
  items,
}: {
  items: {
    href: string;
    title: string;
    summary: string;
    external?: boolean;
    icon?: ReactNode;
    label?: string;
  }[];
}) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((item) => {
        const content = (
          <span className="flex min-w-0 flex-1 flex-col gap-0.5">
            <span className="font-medium wrap-break-word">{item.title}</span>
            <span className="text-sm text-muted-foreground wrap-break-word">{item.summary}</span>
          </span>
        );
        return (
          <li key={item.href}>
            {item.external ? (
              <a href={item.href} target="_blank" rel="noopener noreferrer" className={cardClass}>
                {content}
                {item.label ? <span className="sr-only">{item.label}</span> : null}
                <span className="flex shrink-0 items-center gap-2 text-muted-foreground transition-colors duration-hover group-hover:text-foreground">
                  {item.icon}
                  <ArrowUpRight className="size-4" />
                </span>
              </a>
            ) : (
              <LocaleLink href={item.href} className={cardClass}>
                {content}
                <ArrowRight className={iconClass} />
              </LocaleLink>
            )}
          </li>
        );
      })}
    </ul>
  );
}
