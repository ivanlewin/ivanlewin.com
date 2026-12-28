import { useEffect, useEffectEvent, useState } from "react";

import { addBooks, removeBook, replaceBook } from "./actions";
import { isBook, type Book } from "./books";

// The list comes from the server (Postgres). A change shows at once and is saved in the
// background; the client sends the saves one at a time, so they reach the database in order.

/** Where the list was before it moved to the database. */
const OLD_STORAGE_KEY = "reading-list";

/** Books that were in this browser's localStorage. They move to the database once. */
function oldBooks(): Book[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(OLD_STORAGE_KEY) ?? "[]");
    return Array.isArray(parsed) ? parsed.filter((item) => isBook(item)) : [];
  } catch {
    return [];
  }
}

function forgetOldBooks() {
  try {
    localStorage.removeItem(OLD_STORAGE_KEY);
  } catch {
    // Storage can be blocked; then there was nothing to move.
  }
}

export function useBooks(initial: Book[]) {
  const [books, setBooks] = useState(initial);
  /** True when a save failed: the page then shows what the database does not have. */
  const [failed, setFailed] = useState(false);

  function save(next: Book[], action: Promise<void>) {
    setBooks(next);
    action.catch(() => setFailed(true));
  }

  const moveOldBooks = useEffectEvent(() => {
    const missing = oldBooks().filter((book) => !books.some((other) => other.isbn === book.isbn));
    if (missing.length === 0) {
      forgetOldBooks();
      return;
    }
    setBooks([...books, ...missing]);
    addBooks(missing).then(
      () => forgetOldBooks(),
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
