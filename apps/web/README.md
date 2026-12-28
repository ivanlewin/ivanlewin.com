# web

[ivanlewin.com](https://ivanlewin.com) (Vercel project `ivanlewin.com`, root directory `apps/web`).
The functions run in Washington, D.C. (`iad1`, set in the Vercel project settings, not in `vercel.json`),
next to the Neon database (`us-east-1`, a Vercel storage connected to the project).

English is served without a prefix and Spanish under `/es` (`src/proxy.ts`). The site redirects the old
`recetas.`, `colectivos.`, `resume.`, `experiments.`, `metar.`, `oscars.` and `readinglist.` subdomains, the old `/resume/en` and `/resume/es` paths, and the old `/experiments` paths to their pages (`next.config.ts`).

- `src/app/[locale]/(site)/`: the pages that scroll. `(app)/`: the full-screen
  apps (the bus map). `src/app/api/`: the cron and proxy route handlers.
- `/recetas`: the recipe library. Recipes are JSON documents in Neon Postgres (`DATABASE_URL`, see
  `.env.example`); `pnpm --filter web db:seed` loads `data/recipes.json`. The pages are built ahead
  and rebuilt at most once an hour, so a change in the database shows within an hour (or at once,
  with a redeploy). Each recipe is written in English, with its Spanish words in `translations.es`
  (one entry per ingredient, step and prep line, in the same order); `recetas/localize.ts` picks
  the page's language and translates the unit names.
- `/colectivos`: the bus map (MapLibre), in Spanish in both locales. Its data in
  `public/colectivos/data/` comes from the pipeline in `apps/colectivos`.
- `/resume`: my resume. One data file (`resume-data.ts`) makes the page, the PDF (`/resume/pdf`,
  react-pdf, with the font and the portrait in `assets/resume/`), the Markdown (`/resume/markdown`) and the plain text
  (`/resume/text`).
- `/tools/metar` (`/metar` before; it redirects): METARs and TAFs of any airports, from the JSON endpoints behind aviationweather.gov's
  own METAR page (`weather.ts`). The browser asks `/tools/metar/reports?ids=…`, which this server
  answers from a 2-minute cache; the page is built with the Buenos Aires airports
  (SABE, SAEZ, SADF, SADP, SADM) and keeps the codes in `?ids=`.
- `/oscars` ("Oscars predictions", hidden: not in the header or on the home page): a ballot for the 98th Academy Awards. The nominees (`nominees.ts`) and the winners
  (`winners.ts`) are fixed data; the picks are in Postgres. A signed-in person opens their own ballot, found by their name in
  table `users`: table `oscar_users` has the names, and `oscar_bets` has one row for each name, year and category. A share link holds the picks as one
  character per category (the nominee's position in base 36), so do not change the nominee order.
  `/oscars/compare?name=…&votes=…` shows a friend's picks next to the last ballot opened in that browser.
- `/readinglist` ("My reading list", hidden like `/oscars`): a list of books to read, in Postgres (table `books`). A book added by ISBN gets its details
  from Open Library's Books API, which the browser calls directly (`open-library.ts`).
- The hidden pages need a sign-in: an email link (Resend), for the people in table `users`
  (`pnpm --filter web db:user` adds one). Only an admin can change the reading list. Each page saves with server actions (`actions.ts`) that check the data's shape, and renders on
  each request. `pnpm --filter web db:tables` makes their tables. Data from the time before, in a
  browser's localStorage, moves to the database when that browser opens the page.
- The home page shows the song that plays on my Spotify, or the last one. The page goes out at once
  with a placeholder of the same size, and the server streams the song into the same response
  (`spotify-song.tsx`), so the page never waits for Spotify. One answer from Spotify serves each
  server instance for 5 seconds (`utils/spotify.ts`). The browser asks `/api/spotify` again every
  30 seconds and when the tab comes back.
  `pnpm --filter web spotify:auth` signs in once and keeps the refresh token in Postgres (table
  `spotify_auth`); run it again when the token expires (180 days).
- `/tools`: small tools, such as the OTP key generator (`/tools/otp`) and the GPS speedometer. To add one, create
  `tools/<name>/page.tsx` and add a card to `tools/page.tsx`.
- `src/i18n/`: locales and typed messages. `messages/en.ts` is the source; `es.ts` must match its shape.
- `src/components/`: the site's own components (header, page frame, link cards). The header
  has my name (the way home), the pages (`site-pages.ts`; a row of links on wide screens, a menu
  on narrow ones), my GitHub, LinkedIn and X links, a bar, and a gear: the preferences menu
  (language, theme, texture on or off). Every page uses the page frame (`tool-page.tsx`), the
  home page too, with a card per page; the resume and the bus map have their own layouts. A new
  page goes in `site-pages.ts`, with a `summary` for its card.
- `pnpm --filter web texture`: rebuilds the paper textures (`scripts/texture.py`) and prints their tones.
