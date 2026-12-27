"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main id="main" className="status-page">
      <span className="eyebrow">A SMALL KITCHEN HICCUP</span>
      <h1>The recipes couldn’t load.</h1>
      <p>Please try again in a moment.</p>
      <button className="button" onClick={reset}>
        Try again
      </button>
    </main>
  );
}
