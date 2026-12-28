// A book on the reading list, and the pure logic around it: ISBNs, the edit form's draft, search,
// sorting. Shared by the store, the forms and the list.

export type Book = {
  /** Digits only (and a final X for ISBN-10): the book's id in the list. */
  isbn: string;
  title: string;
  subtitle?: string;
  authors: string[];
  coverUrl?: string;
  /** Where to find the book online. Without it the card searches Amazon by ISBN. */
  link?: string;
  /** As the source gives it: "2003", "March 2003". */
  published?: string;
  pages?: number;
};

/** A book from outside this code: the browser's old storage, or a request to the server. */
export function isBook(value: unknown): value is Book {
  if (typeof value !== "object" || value === null) return false;
  const book = value as Partial<Book>;
  return (
    typeof book.isbn === "string" &&
    typeof book.title === "string" &&
    Array.isArray(book.authors) &&
    book.authors.every((author) => typeof author === "string")
  );
}

export type SortField = "title" | "published" | "pages";
export type SortOrder = "asc" | "desc";

/** "978-0-14-044913-6" → "9780140449136". */
export function normalizeIsbn(text: string): string {
  return text.toUpperCase().replaceAll(/[\s-]/gu, "");
}

/** An ISBN-10 or ISBN-13 with a correct check digit. Takes a normalized ISBN. */
export function isValidIsbn(isbn: string): boolean {
  if (/^\d{9}[\dX]$/u.test(isbn)) {
    const sum = [...isbn].reduce(
      (total, char, index) => total + (char === "X" ? 10 : Number(char)) * (10 - index),
      0,
    );
    return sum % 11 === 0;
  }
  if (/^\d{13}$/u.test(isbn)) {
    const sum = [...isbn].reduce(
      (total, char, index) => total + Number(char) * (index % 2 === 0 ? 1 : 3),
      0,
    );
    return sum % 10 === 0;
  }
  return false;
}

export function findUrl(book: Book): string {
  return book.link || `https://www.amazon.com/s?k=${book.isbn}`;
}

/** The form's text fields for a book. */
export type Draft = Record<
  "title" | "subtitle" | "authors" | "isbn" | "link" | "coverUrl" | "published" | "pages",
  string
>;

export const EMPTY_DRAFT: Draft = {
  title: "",
  subtitle: "",
  authors: "",
  isbn: "",
  link: "",
  coverUrl: "",
  published: "",
  pages: "",
};

export function toDraft(book: Book): Draft {
  return {
    title: book.title,
    subtitle: book.subtitle ?? "",
    authors: book.authors.join(", "),
    isbn: book.isbn,
    link: book.link ?? "",
    coverUrl: book.coverUrl ?? "",
    published: book.published ?? "",
    pages: book.pages ? String(book.pages) : "",
  };
}

/** A trimmed text field, or undefined when it is empty. */
function optional(value: string): string | undefined {
  return value.trim() || undefined;
}

export function fromDraft(draft: Draft): Book {
  const pages = Math.trunc(Number(draft.pages));
  return {
    isbn: normalizeIsbn(draft.isbn),
    title: draft.title.trim(),
    subtitle: optional(draft.subtitle),
    authors: draft.authors
      .split(",")
      .map((author) => author.trim())
      .filter(Boolean),
    link: optional(draft.link),
    coverUrl: optional(draft.coverUrl),
    published: optional(draft.published),
    pages: pages > 0 ? pages : undefined,
  };
}

export function allAuthors(books: Book[]): string[] {
  return [...new Set(books.flatMap((book) => book.authors))].toSorted((a, b) => a.localeCompare(b));
}

/** The year in a free-form date ("March 2003" → 2003). */
function year(published: string | undefined): number | null {
  const match = /\d{4}/u.exec(published ?? "");
  return match ? Number(match[0]) : null;
}

export function filterBooks(books: Book[], query: string, author: string | null): Book[] {
  const words = query.toLowerCase().trim();
  const isbn = normalizeIsbn(query);
  return books.filter(
    (book) =>
      (author === null || book.authors.includes(author)) &&
      (words === "" ||
        book.isbn === isbn ||
        [book.title, book.subtitle ?? "", ...book.authors].join(" ").toLowerCase().includes(words)),
  );
}

/** Books without the value (no date, no page count) go last in both orders. */
export function sortBooks(books: Book[], field: SortField, order: SortOrder): Book[] {
  const sign = order === "asc" ? 1 : -1;
  const value = (book: Book) =>
    field === "published" ? year(book.published) : (book.pages ?? null);
  return books.toSorted((a, b) => {
    if (field === "title") return sign * a.title.localeCompare(b.title);
    const left = value(a);
    const right = value(b);
    if (left === null || right === null) return (left === null ? 1 : 0) - (right === null ? 1 : 0);
    return sign * (left - right);
  });
}
