"use client";

import { useMessages } from "@/i18n/client";
import { Button } from "@ivanlewin/ui/button";
import { ArrowDown, ArrowUp, ChevronDown, Search, X } from "@ivanlewin/ui/icons";
import { Input, inputVariants } from "@ivanlewin/ui/input";
import { SegmentedControl } from "@ivanlewin/ui/segmented-control";

import type { SortField, SortOrder } from "./books";

export type ListView = {
  query: string;
  /** Null shows every author. */
  author: string | null;
  field: SortField;
  order: SortOrder;
};

/** Search, the author filter and the sort order of the list. */
export function ListControls({
  view,
  authors,
  onChange,
}: {
  view: ListView;
  authors: string[];
  onChange: (view: ListView) => void;
}) {
  const t = useMessages().readinglist.list;
  const set = (change: Partial<ListView>) => onChange({ ...view, ...change });

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            value={view.query}
            onChange={(event) => set({ query: event.target.value })}
            placeholder={t.search}
            aria-label={t.search}
            className="ps-9 pe-9 [&::-webkit-search-cancel-button]:hidden"
          />
          {view.query ? (
            <Button
              variant="muted"
              size="icon-sm"
              aria-label={t.clearSearch}
              onClick={() => set({ query: "" })}
              className="absolute top-1/2 right-0.5 size-8 -translate-y-1/2"
            >
              <X />
            </Button>
          ) : null}
        </div>
        <div className="relative sm:w-56">
          <select
            aria-label={t.author}
            value={view.author ?? ""}
            onChange={(event) => set({ author: event.target.value || null })}
            className={`${inputVariants()} appearance-none pe-9`}
          >
            <option value="">{t.allAuthors}</option>
            {authors.map((author) => (
              <option key={author} value={author}>
                {author}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground" />
        </div>
      </div>
      <div className="flex items-center gap-2">
        <SegmentedControl
          aria-label={t.sort}
          value={view.field}
          onValueChange={(field) => set({ field })}
          options={(["title", "published", "pages"] as const).map((value) => ({
            value,
            label: t.sortBy[value],
          }))}
        />
        <Button
          variant="muted"
          size="icon"
          title={view.order === "asc" ? t.ascending : t.descending}
          aria-label={view.order === "asc" ? t.ascending : t.descending}
          onClick={() => set({ order: view.order === "asc" ? "desc" : "asc" })}
        >
          {view.order === "asc" ? <ArrowUp /> : <ArrowDown />}
        </Button>
      </div>
    </div>
  );
}
