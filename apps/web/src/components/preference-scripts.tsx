import { FirstLoadOnly } from "@ivanlewin/ui/theme";
import { ThemeScript } from "@ivanlewin/ui/theme-script";

import { GRAIN_KEY } from "./text-grain-constants";

// Like `ThemeScript`: it runs before the first paint, so a page with the grain off never shows it.
// The script is plain ES5 in a string, as it runs before any bundle loads.
const SCRIPT = `(function(){try{if(localStorage.getItem("${GRAIN_KEY}")==="off")document.documentElement.setAttribute("data-grain","off")}catch(_){}})()`;

/** The theme and grain scripts. Put it first in <head>, with `suppressHydrationWarning` on <html>. */
export function PreferenceScripts() {
  return (
    <>
      <ThemeScript />
      <FirstLoadOnly>
        {/* oxlint-disable-next-line react/no-danger -- a fixed string we own, never user input */}
        <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />
      </FirstLoadOnly>
    </>
  );
}
