"use client";

import { useMessages } from "@/i18n/client";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@ivanlewin/ui/tabs";

import { BookForm } from "./book-form";
import { EMPTY_DRAFT, type Book } from "./books";
import { IsbnForm } from "./isbn-form";

/** Adds a book by its ISBN (Open Library has the details) or by its details typed in. */
export function AddBook({ onAdd }: { onAdd: (book: Book) => boolean }) {
  const t = useMessages().readinglist;
  return (
    <section aria-labelledby="add-book" className="flex flex-col gap-4 rounded-xl p-5 surface-tile">
      <h2 id="add-book" className="text-sm font-medium">
        {t.add.title}
      </h2>
      <Tabs defaultValue="isbn">
        <TabsList>
          <TabsTab value="isbn">{t.add.byIsbn}</TabsTab>
          <TabsTab value="details">{t.add.byDetails}</TabsTab>
        </TabsList>
        <TabsPanel value="isbn">
          <IsbnForm onAdd={onAdd} />
        </TabsPanel>
        <TabsPanel value="details">
          <BookForm
            initial={EMPTY_DRAFT}
            submitLabel={t.add.submit}
            onSubmit={(book) => (onAdd(book) ? null : t.add.duplicate)}
          />
        </TabsPanel>
      </Tabs>
    </section>
  );
}
