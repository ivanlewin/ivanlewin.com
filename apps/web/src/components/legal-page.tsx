import type { ReactNode } from "react";

import { ToolPage } from "./tool-page";

/** The frame of /privacy and /terms: a title, the date of the last change, then the text. */
export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <ToolPage title={title} description={<p>{updated}</p>}>
      <article className="flex max-w-prose flex-col gap-4 text-pretty [&_a]:underline [&_a]:underline-offset-2 [&_h2]:mt-6 [&_h2]:text-lg [&_h2]:font-semibold [&_li]:ms-5 [&_li]:list-disc [&_li]:ps-1 [&_li+li]:mt-2 [&_strong]:font-medium">
        {children}
      </article>
    </ToolPage>
  );
}
