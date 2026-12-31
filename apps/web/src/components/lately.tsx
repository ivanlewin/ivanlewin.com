import type { Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/messages";

import { LastFilm } from "./last-film";
import { SpotifySong } from "./spotify-song";
import { StepsToday } from "./steps-today";

/** What I do lately: my Spotify song, my last Letterboxd film and my steps today, side by side. */
export function Lately({ locale, messages }: { locale: Locale; messages: Messages }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
      <SpotifySong />
      <LastFilm locale={locale} text={messages.home.film} />
      <StepsToday locale={locale} text={messages.home.steps} />
    </div>
  );
}
