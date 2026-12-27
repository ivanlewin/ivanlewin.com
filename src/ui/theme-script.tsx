// A server component on purpose: a <script> rendered by a client component makes React warn
// that it never runs on the client.

export const STORAGE_KEY = "theme";
export const DARK_QUERY = "(prefers-color-scheme: dark)";

/** Kept as plain ES5 in a string: it runs before any bundle loads. */
const SCRIPT = `(function(){try{var c=localStorage.getItem("${STORAGE_KEY}");var d=c==="dark"||(c!=="light"&&matchMedia("${DARK_QUERY}").matches);var e=document.documentElement;e.classList.toggle("dark",d);e.style.colorScheme=d?"dark":"light"}catch(_){}})()`;

/** Put it first in <head>. Pair it with `suppressHydrationWarning` on <html>. */
export function ThemeScript() {
  // oxlint-disable-next-line react/no-danger -- a fixed string we own, never user input
  return <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />;
}
