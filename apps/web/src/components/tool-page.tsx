import type { ReactNode } from "react";

import { Breadcrumbs } from "@ivanlewin/ui/breadcrumbs";

import { LocaleLink } from "@/i18n/link";

/** The frame of an inner page: breadcrumbs, the page title, its description, then the content. */
export function ToolPage({
  breadcrumbs,
  title,
  description,
  children,
}: {
  breadcrumbs: { href: string; label: string }[];
  title: string;
  description?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-6 pt-6 pb-16">
      <div className="flex flex-col gap-4">
        <Breadcrumbs
          items={breadcrumbs}
          current={title}
          renderLink={({ href, label, className }) => (
            <LocaleLink href={href} className={className}>
              {label}
            </LocaleLink>
          )}
        />
        <h1 className="text-2xl font-semibold text-balance">{title}</h1>
        {description ? (
          <div className="flex max-w-prose flex-col gap-3 text-pretty text-muted-foreground">
            {description}
          </div>
        ) : null}
      </div>
      {children}
    </div>
  );
}
