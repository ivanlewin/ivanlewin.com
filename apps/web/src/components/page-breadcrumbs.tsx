"use client";

import { useMessages } from "@/i18n/client";
import { LocaleLink } from "@/i18n/link";
import { Breadcrumbs } from "@ivanlewin/ui/breadcrumbs";

export type Breadcrumb = { href: string; label: string };

/** The page's ancestors, as links, then the page. */
export function PageBreadcrumbs({ items, current }: { items: Breadcrumb[]; current: string }) {
  const { nav } = useMessages();
  return (
    <Breadcrumbs
      label={nav.breadcrumbs}
      className="print:hidden"
      items={items}
      current={current}
      renderLink={({ href, label, className }) => (
        <LocaleLink href={href} className={className}>
          {label}
        </LocaleLink>
      )}
    />
  );
}
