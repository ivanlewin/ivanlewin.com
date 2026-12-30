import type { ReactNode } from "react";

import { cx } from "@ivanlewin/ui/utils";

import { PageBreadcrumbs, type Breadcrumb } from "./page-breadcrumbs";

/** The frame of a page: breadcrumbs (not on the home page), the title, its description, then the content. */
export function ToolPage({
  breadcrumbs,
  title,
  description,
  wide = false,
  children,
}: {
  breadcrumbs?: Breadcrumb[];
  title: string;
  description?: ReactNode;
  /** For content that needs the room, such as a recipe table. */
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={cx(
        "mx-auto flex w-full flex-col gap-8 px-6 pt-6 pb-16 print:max-w-none print:p-0",
        wide ? "max-w-6xl" : "max-w-3xl",
      )}
    >
      <div className="flex flex-col gap-4">
        {breadcrumbs ? <PageBreadcrumbs items={breadcrumbs} current={title} /> : null}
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
