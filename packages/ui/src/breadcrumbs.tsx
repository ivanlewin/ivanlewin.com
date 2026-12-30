import type { ReactNode } from "react";

/**
 * Where a page sits: each ancestor as a link, then the page itself. Pages navigate up with
 * breadcrumbs, never a back arrow (DESIGN.md). `renderLink` draws a link, so that an app can pass
 * its router's link.
 */
export function Breadcrumbs({
  label,
  items,
  current,
  renderLink,
  className,
}: {
  /** The name of the navigation, such as "Breadcrumb", in the page's language. */
  label: string;
  items: { href: string; label: string }[];
  current: string;
  renderLink: (item: { href: string; label: string; className: string }) => ReactNode;
  className?: string;
}) {
  return (
    <nav aria-label={label} className={className}>
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
        {items.map((item) => (
          <li key={item.href} className="flex items-center gap-1.5">
            {renderLink({
              ...item,
              className:
                "rounded-xs transition-colors duration-hover hover:text-foreground focus-ring",
            })}
            <span aria-hidden className="text-border">
              /
            </span>
          </li>
        ))}
        <li aria-current="page" className="text-foreground">
          {current}
        </li>
      </ol>
    </nav>
  );
}
