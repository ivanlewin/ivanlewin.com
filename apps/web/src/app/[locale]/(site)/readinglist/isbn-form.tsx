"use client";

import { useState, type FormEvent } from "react";

import { useMessages } from "@/i18n/client";
import { format } from "@/i18n/format";
import { Button } from "@ivanlewin/ui/button";
import { Field, fieldControlProps } from "@ivanlewin/ui/field";
import { Plus } from "@ivanlewin/ui/icons";
import { Input } from "@ivanlewin/ui/input";

import { isValidIsbn, normalizeIsbn, type Book } from "./books";
import { lookUp } from "./open-library";

/** Looks the ISBN up on Open Library and adds the book it finds. */
export function IsbnForm({ onAdd }: { onAdd: (book: Book) => boolean }) {
  const t = useMessages().readinglist;
  const [isbn, setIsbn] = useState("");
  const [looking, setLooking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [added, setAdded] = useState<string | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const code = normalizeIsbn(isbn);
    setAdded(null);
    if (!isValidIsbn(code)) {
      setError(t.add.invalid);
      return;
    }
    setLooking(true);
    try {
      const book = await lookUp(code);
      if (book === null) setError(t.add.notFound);
      else if (onAdd(book)) {
        setIsbn("");
        setAdded(format(t.add.added, { title: book.title }));
      } else setError(t.add.duplicate);
    } catch {
      setError(t.add.failed);
    } finally {
      setLooking(false);
    }
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-2">
      <Field label={t.fields.isbn} htmlFor="isbn-lookup" hint={t.add.isbnHint} error={error}>
        <div className="flex gap-2">
          <Input
            id="isbn-lookup"
            inputMode="numeric"
            autoComplete="off"
            value={isbn}
            onChange={(event) => {
              setIsbn(event.target.value);
              setError(null);
            }}
            placeholder="978-0-14-044913-6"
            {...fieldControlProps("isbn-lookup", { hint: t.add.isbnHint, error })}
          />
          <Button type="submit" disabled={looking || isbn.trim() === ""}>
            <Plus />
            {looking ? t.add.looking : t.add.submit}
          </Button>
        </div>
      </Field>
      <p aria-live="polite" className="min-h-5 text-sm text-muted-foreground">
        {added}
      </p>
    </form>
  );
}
