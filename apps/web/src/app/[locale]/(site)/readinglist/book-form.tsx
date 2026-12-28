"use client";

import { useId, useState, type FormEvent } from "react";

import { useMessages } from "@/i18n/client";
import { Button } from "@ivanlewin/ui/button";
import { Field, fieldControlProps } from "@ivanlewin/ui/field";
import { Input } from "@ivanlewin/ui/input";

import { fromDraft, isValidIsbn, normalizeIsbn, type Book, type Draft } from "./books";

const FIELDS = [
  { name: "title", required: true, wide: true },
  { name: "subtitle", wide: true },
  { name: "authors", required: true, wide: true },
  { name: "isbn", required: true },
  { name: "published" },
  { name: "pages", type: "number" },
  { name: "link", type: "url" },
  { name: "coverUrl", type: "url", wide: true },
] as const satisfies readonly {
  name: keyof Draft;
  required?: boolean;
  wide?: boolean;
  type?: string;
}[];

/**
 * A book's details, to add one by hand or to edit one. `onSubmit` returns an error about the ISBN
 * (such as "already in your list"), or null when it took the book.
 */
export function BookForm({
  initial,
  submitLabel,
  onSubmit,
  onCancel,
}: {
  initial: Draft;
  submitLabel: string;
  onSubmit: (book: Book) => string | null;
  onCancel?: () => void;
}) {
  const t = useMessages().readinglist;
  const id = useId();
  const [draft, setDraft] = useState(initial);
  const [isbnError, setIsbnError] = useState<string | null>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isValidIsbn(normalizeIsbn(draft.isbn))) {
      setIsbnError(t.add.invalid);
      return;
    }
    const error = onSubmit(fromDraft(draft));
    setIsbnError(error);
    // A form that adds starts over; one that edits closes, so it keeps what it showed.
    if (!error && !onCancel) setDraft(initial);
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        {FIELDS.map((field) => {
          const htmlFor = `${id}-${field.name}`;
          const hint = field.name === "authors" ? t.fields.authorsHint : undefined;
          const error = field.name === "isbn" ? isbnError : undefined;
          return (
            <Field
              key={field.name}
              label={t.fields[field.name]}
              htmlFor={htmlFor}
              hint={hint}
              error={error}
              className={"wide" in field ? "sm:col-span-2" : undefined}
            >
              <Input
                id={htmlFor}
                type={"type" in field ? field.type : "text"}
                min={field.name === "pages" ? 1 : undefined}
                required={"required" in field}
                value={draft[field.name]}
                onChange={(event) => {
                  setDraft({ ...draft, [field.name]: event.target.value });
                  if (field.name === "isbn") setIsbnError(null);
                }}
                {...fieldControlProps(htmlFor, { hint, error })}
              />
            </Field>
          );
        })}
      </div>
      <div className="flex justify-end gap-2">
        {onCancel ? (
          <Button type="button" variant="ghost" onClick={onCancel}>
            {t.book.cancel}
          </Button>
        ) : null}
        <Button type="submit">{submitLabel}</Button>
      </div>
    </form>
  );
}
