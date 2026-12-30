"use client";

import { useMessages } from "@/i18n/client";
import { LocaleLink, ToolLink } from "@/i18n/link";
import { Breadcrumbs } from "@ivanlewin/ui/breadcrumbs";

export type Breadcrumb = {
  href: string;
  label: string;
  /** A page of this tool, on its subdomain. Others are pages of the site. */
  inTool?: boolean;
};

/** The page's ancestors, as links, then the page. */
export function PageBreadcrumbs({ items, current }: { items: Breadcrumb[]; current: string }) {
  const { nav } = useMessages();
  return (
    <Breadcrumbs
      label={nav.breadcrumbs}
      className="print:hidden"
      items={items}
      current={current}
      renderLink={({ href, label, className }) => {
        const Link = items.find((item) => item.href === href)?.inTool ? ToolLink : LocaleLink;
        return (
          <Link href={href} className={className}>
            {label}
          </Link>
        );
      }}
    />
  );
}
