import { FirstLoadOnly } from "@ivanlewin/ui/theme";
import { ThemeScript } from "@ivanlewin/ui/theme-script";

import { TEXTURE_KEY } from "./texture-constants";

// Like `ThemeScript`: it runs before the first paint, so a page with the texture off never shows it.
// The script is plain ES5 in a string, as it runs before any bundle loads.
const SCRIPT = `(function(){try{if(localStorage.getItem("${TEXTURE_KEY}")==="off")document.documentElement.setAttribute("data-texture","off")}catch(_){}})()`;

/** The theme and texture scripts. Put it first in <head>, with `suppressHydrationWarning` on <html>. */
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
