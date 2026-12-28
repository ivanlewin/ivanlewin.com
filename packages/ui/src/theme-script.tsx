import { FirstLoadOnly } from "./theme";
import { DARK_QUERY, STORAGE_KEY } from "./theme-constants";

// A server component, so that the <script> is in the server HTML and runs before the first paint.
// `FirstLoadOnly` drops it from later renders in the browser, where it would never run.

/** Kept as plain ES5 in a string: it runs before any bundle loads. */
const SCRIPT = `(function(){try{var c=localStorage.getItem("${STORAGE_KEY}");var d=c==="dark"||(c!=="light"&&matchMedia("${DARK_QUERY}").matches);var e=document.documentElement;e.classList.toggle("dark",d);e.style.colorScheme=d?"dark":"light"}catch(_){}})()`;

/** Put it first in <head>. Pair it with `suppressHydrationWarning` on <html>. */
export function ThemeScript() {
  return (
    <FirstLoadOnly>
      {/* oxlint-disable-next-line react/no-danger -- a fixed string we own, never user input */}
      <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />
    </FirstLoadOnly>
  );
}
