import type { Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/messages";

import { LastFilm } from "./last-film";
import { SpotifySong } from "./spotify-song";

/** What I listen to and watch lately: my Spotify song and my last Letterboxd film, side by side. */
export function Lately({ locale, messages }: { locale: Locale; messages: Messages }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
      <SpotifySong />
      <LastFilm locale={locale} text={messages.home.film} />
    </div>
  );
}
