import type { Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/messages";

import { LastFilm } from "./last-film";
import { SpotifySong } from "./spotify-song";
import { ActivityLastDay } from "./activity-last-day";

/**
 * What I do lately: my Spotify song, my last Letterboxd film and my activity in the last 24 hours, two
 * to a row. A card alone in its row (the last of an odd number) takes the whole row, so the cards
 * fill the rows whichever of them show. Each card is a heading and a tile in two rows of a subgrid
 * (`row-span-2 grid grid-rows-subgrid`), so the tiles of a row line up and have one height even when
 * a heading or a title wraps. Two columns start at md: below it, a tile is too narrow for its text.
 */
export function Lately({ locale, messages }: { locale: Locale; messages: Messages }) {
  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-6 md:grid-cols-2 md:[&>:last-child:nth-child(odd)]:col-span-2">
      <SpotifySong />
      <LastFilm locale={locale} text={messages.home.film} />
      <ActivityLastDay locale={locale} text={messages.home.activity} />
    </div>
  );
}
