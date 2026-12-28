import { useSyncExternalStore } from "react";

import type { Book } from "./books";

// The list lives in this browser's localStorage. The server knows none, so it renders an empty
// list and the browser fills it in after hydration.

const STORAGE_KEY = "reading-list";
const CHANGE_EVENT = "readinglist";
const NONE: Book[] = [];

let lastRaw: string | null = null;
let lastBooks: Book[] = NONE;

function isBook(value: unknown): value is Book {
  if (typeof value !== "object" || value === null) return false;
  const book = value as Partial<Book>;
  return (
    typeof book.isbn === "string" && typeof book.title === "string" && Array.isArray(book.authors)
  );
}

/** The same array while the stored text is the same, as useSyncExternalStore requires. */
function read(): Book[] {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
  } catch {
    return lastBooks;
  }
  if (raw !== lastRaw) {
    lastRaw = raw;
    try {
      const parsed: unknown = raw === null ? [] : JSON.parse(raw);
      lastBooks = Array.isArray(parsed) ? parsed.filter((item) => isBook(item)) : NONE;
    } catch {
      lastBooks = NONE;
    }
  }
  return lastBooks;
}

function write(books: Book[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
  } catch {
    // Storage can be blocked; the list then lasts until the page closes.
    lastBooks = books;
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

export function useBooks() {
  const books = useSyncExternalStore(subscribe, read, () => NONE);
  return {
    books,
    /** False when the list already has a book with this ISBN. */
    add(book: Book): boolean {
      const current = read();
      if (current.some((other) => other.isbn === book.isbn)) return false;
      write([...current, book]);
      return true;
    },
    /** False when the new ISBN belongs to another book in the list. */
    replace(isbn: string, book: Book): boolean {
      const current = read();
      if (book.isbn !== isbn && current.some((other) => other.isbn === book.isbn)) return false;
      write(current.map((other) => (other.isbn === isbn ? book : other)));
      return true;
    },
    remove(isbn: string) {
      write(read().filter((book) => book.isbn !== isbn));
    },
  };
}
