"use client";

import { useState } from "react";

import { useMessages } from "@/i18n/client";
import { format } from "@/i18n/format";
import { BookOpen } from "@ivanlewin/ui/icons";

import { AddBook } from "./add-book";
import { BookCard } from "./book-card";
import { allAuthors, filterBooks, sortBooks } from "./books";
import { ListControls, type ListView } from "./list-controls";
import { useBooks } from "./use-books";

/** The add form, the controls and the books. */
export function ReadingList() {
  const t = useMessages().readinglist;
  const { books, add, replace, remove } = useBooks();
  const [view, setView] = useState<ListView>({
    query: "",
    author: null,
    field: "title",
    order: "asc",
  });
  const authors = allAuthors(books);
  // An author that left the list (removed or edited away) no longer filters it.
  const author = view.author !== null && authors.includes(view.author) ? view.author : null;
  const shown = sortBooks(filterBooks(books, view.query, author), view.field, view.order);

  return (
    <div className="flex flex-col gap-6">
      <AddBook onAdd={add} />

      {books.length === 0 ? (
        <div className="flex flex-col items-center gap-3 py-10 text-center">
          <BookOpen className="size-6 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">{t.list.empty}</p>
        </div>
      ) : (
        <>
          <ListControls view={{ ...view, author }} authors={authors} onChange={setView} />
          <p aria-live="polite" className="text-sm text-muted-foreground tabular-nums">
            {format(books.length === 1 ? t.list.count.one : t.list.count.other, {
              shown: shown.length,
              total: books.length,
            })}
          </p>
          {shown.length > 0 ? (
            <ul className="flex flex-col gap-4">
              {shown.map((book) => (
                <BookCard
                  key={book.isbn}
                  book={book}
                  onSave={(next) => (replace(book.isbn, next) ? null : t.add.duplicate)}
                  onRemove={() => remove(book.isbn)}
                />
              ))}
            </ul>
          ) : (
            <p className="py-10 text-center text-sm text-muted-foreground">{t.list.noMatch}</p>
          )}
        </>
      )}
    </div>
  );
}
