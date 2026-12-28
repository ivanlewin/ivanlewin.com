"use client";

import { useState } from "react";

import { useMessages } from "@/i18n/client";
import { format } from "@/i18n/format";
import { Button } from "@ivanlewin/ui/button";
import { ExternalLink } from "@ivanlewin/ui/external-link";
import { BookOpen, Pencil, Trash } from "@ivanlewin/ui/icons";

import { BookForm } from "./book-form";
import { findUrl, toDraft, type Book } from "./books";

/** One book: its cover and details, or the form that edits them. */
export function BookCard({
  book,
  onSave,
  onRemove,
}: {
  book: Book;
  /** Returns an error about the ISBN, or null when it saved. */
  onSave: (book: Book) => string | null;
  onRemove: () => void;
}) {
  const t = useMessages().readinglist;
  const [editing, setEditing] = useState(false);
  const meta = [
    book.published ? format(t.book.published, { date: book.published }) : null,
    book.pages ? format(t.book.pages, { count: book.pages }) : null,
    format(t.book.isbn, { isbn: book.isbn }),
  ].filter(Boolean);

  if (editing) {
    return (
      <li className="rounded-xl p-5 surface-tile">
        <BookForm
          initial={toDraft(book)}
          submitLabel={t.book.save}
          onSubmit={(next) => {
            const error = onSave(next);
            if (!error) setEditing(false);
            return error;
          }}
          onCancel={() => setEditing(false)}
        />
      </li>
    );
  }

  return (
    <li className="flex gap-4 rounded-xl p-4 surface-tile">
      <Cover key={book.coverUrl} url={book.coverUrl} />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <h3 className="font-medium text-pretty">{book.title}</h3>
        {book.subtitle ? (
          <p className="text-sm text-pretty text-muted-foreground">{book.subtitle}</p>
        ) : null}
        {book.authors.length > 0 ? (
          <p className="text-sm">{format(t.book.by, { authors: book.authors.join(", ") })}</p>
        ) : null}
        <p className="text-xs text-muted-foreground tabular-nums">{meta.join(" · ")}</p>
        <ExternalLink href={findUrl(book)} className="mt-auto w-fit pt-2 text-sm">
          {t.book.find}
        </ExternalLink>
      </div>
      <div className="flex shrink-0 gap-1 self-start">
        <Button
          variant="muted"
          size="icon-sm"
          title={t.book.edit}
          aria-label={format(t.book.editLabel, { title: book.title })}
          onClick={() => setEditing(true)}
        >
          <Pencil />
        </Button>
        <Button
          variant="muted"
          size="icon-sm"
          title={t.book.remove}
          aria-label={format(t.book.removeLabel, { title: book.title })}
          onClick={onRemove}
        >
          <Trash />
        </Button>
      </div>
    </li>
  );
}

/** The cover, or a book icon when there is none or it does not load. Keyed by its URL. */
function Cover({ url }: { url?: string }) {
  const [failed, setFailed] = useState(false);
  const box = "h-30 w-20 shrink-0 rounded-md bg-muted";
  if (!url || failed) {
    return (
      <div className={`${box} flex items-center justify-center text-muted-foreground`}>
        <BookOpen className="size-6" />
      </div>
    );
  }
  return (
    // oxlint-disable-next-line nextjs/no-img-element -- covers come from any site the visitor types
    <img
      src={url}
      alt=""
      loading="lazy"
      onError={() => setFailed(true)}
      className={`${box} object-cover`}
    />
  );
}
