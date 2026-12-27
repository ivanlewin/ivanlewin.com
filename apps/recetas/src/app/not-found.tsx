import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="status-page">
      <span className="eyebrow">404 · RECIPE NOT FOUND</span>
      <h1>This one isn’t in the book.</h1>
      <p>There’s still something good in the library.</p>
      <Link className="button" href="/">
        Back to recipes →
      </Link>
    </main>
  );
}
