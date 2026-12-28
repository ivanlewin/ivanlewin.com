import type { Book } from "./books";

// The book's details from Open Library's Books API, which any site may call from the browser.

type Entry = {
  title?: string;
  subtitle?: string;
  authors?: { name: string }[];
  cover?: { medium?: string; large?: string };
  identifiers?: { amazon?: string[] };
  publish_date?: string;
  number_of_pages?: number;
};

/** The book, or null when Open Library has no book with this ISBN. Throws when it does not answer. */
export async function lookUp(isbn: string): Promise<Book | null> {
  const response = await fetch(
    `https://openlibrary.org/api/books?bibkeys=ISBN:${isbn}&format=json&jscmd=data`,
  );
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const data = (await response.json()) as Record<string, Entry | undefined>;
  const entry = data[`ISBN:${isbn}`];
  if (!entry?.title) return null;
  const amazon = entry.identifiers?.amazon?.[0];
  return {
    isbn,
    title: entry.title,
    subtitle: entry.subtitle,
    authors: entry.authors?.map((author) => author.name) ?? [],
    coverUrl: entry.cover?.medium ?? entry.cover?.large,
    link: amazon ? `https://www.amazon.com/dp/${amazon}` : undefined,
    published: entry.publish_date,
    pages: entry.number_of_pages,
  };
}
