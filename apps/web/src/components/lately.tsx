import type { Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/messages";

import { LastFilm } from "./last-film";
import { SpotifySong } from "./spotify-song";
import { ActivityLastDay } from "./activity-last-day";

/** What I do lately: my Spotify song, my last Letterboxd film and my activity in the last 24 hours, side by side. */
export function Lately({ locale, messages }: { locale: Locale; messages: Messages }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
      <SpotifySong />
      <LastFilm locale={locale} text={messages.home.film} />
      <ActivityLastDay locale={locale} text={messages.home.activity} />
    </div>
  );
}
