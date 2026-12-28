import { useEffect, useEffectEvent, useState } from "react";

import { forgetOld, readOld } from "@/utils/old-storage";

import { addBooks, removeBook, replaceBook } from "./actions";
import { isBook, type Book } from "./books";

// The list comes from the server (Postgres). A change shows at once and is saved in the
// background; the client sends the saves one at a time, so they reach the database in order.

/** Where the list was before it moved to the database. */
const OLD_STORAGE_KEY = "reading-list";

export function useBooks(initial: Book[]) {
  const [books, setBooks] = useState(initial);
  /** True when a save failed: the page then shows what the database does not have. */
  const [failed, setFailed] = useState(false);

  function save(next: Book[], action: Promise<void>) {
    setBooks(next);
    action.catch(() => setFailed(true));
  }

  // Books from this browser's localStorage move to the database once.
  const moveOldBooks = useEffectEvent(() => {
    const old = readOld(OLD_STORAGE_KEY);
    const missing = (Array.isArray(old) ? old.filter((item) => isBook(item)) : []).filter(
      (book) => !books.some((other) => other.isbn === book.isbn),
    );
    if (missing.length === 0) {
      forgetOld(OLD_STORAGE_KEY);
      return;
    }
    setBooks([...books, ...missing]);
    addBooks(missing).then(
      () => forgetOld(OLD_STORAGE_KEY),
      () => setFailed(true),
    );
  });
  // oxlint-disable-next-line react/set-state-in-effect -- localStorage is known only in the browser
  useEffect(() => moveOldBooks(), []);

  return {
    books,
    failed,
    /** False when the list already has a book with this ISBN. */
    add(book: Book): boolean {
      if (books.some((other) => other.isbn === book.isbn)) return false;
      save([...books, book], addBooks([book]));
      return true;
    },
    /** False when the new ISBN belongs to another book in the list. */
    replace(isbn: string, book: Book): boolean {
      if (book.isbn !== isbn && books.some((other) => other.isbn === book.isbn)) return false;
      save(
        books.map((other) => (other.isbn === isbn ? book : other)),
        replaceBook(isbn, book),
      );
      return true;
    },
    remove(isbn: string) {
      save(
        books.filter((book) => book.isbn !== isbn),
        removeBook(isbn),
      );
    },
  };
}
