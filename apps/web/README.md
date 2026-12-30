# web

[ivanlewin.com](https://ivanlewin.com) (Vercel project `ivanlewin.com`, root directory `apps/web`).
The functions run in Washington, D.C. (`iad1`, set in the Vercel project settings, not in `vercel.json`),
next to the Neon database (`us-east-1`, a Vercel storage connected to the project).

English is served without a prefix and Spanish under `/es` (`src/proxy.ts`). Every page and tool is
in both languages. The site redirects the old `recetas.`, `resume.`, `experiments.`, `oscars.` and
`readinglist.` subdomains, the old `/recetas`, `/resume/en`, `/resume/es` and `/experiments` paths to
their pages (`next.config.ts`).

Each tool has its own subdomain: `colectivos.`, `envios.`, `metar.`, `otp.` and `speedometer.ivanlewin.com`
(each one a domain of the Vercel project). The proxy rewrites `otp.ivanlewin.com/es` to the route
`/es/tools/otp`, sends a path the tool does not have to the tool's first page, and redirects the
tools' old paths on ivanlewin.com (`/tools/otp`, `/colectivos`) to their subdomains. The list of
tools, their paths and the URL helpers are in `src/tools.ts`. On the dev server, a tool is at
`otp.localhost:3000`.

- `src/app/[locale]/(site)/`: the pages of ivanlewin.com. `(tools)/tools/<tool>/`: the tools. Each
  tool's `layout.tsx` uses `ToolShell` (`components/tool-shell.tsx`), which marks the pages as the
  tool's (`ToolHost`, in `i18n/client.tsx`): their links to the site (`LocaleLink`) go to
  ivanlewin.com, and their links to their own pages (`ToolLink`) stay on the subdomain.
  `src/app/api/spotify`: the Spotify route handler.
- `/recipes`: the recipe library. Recipes are JSON documents in Neon Postgres (`DATABASE_URL`, see
  `.env.example`); `pnpm --filter web db:seed` loads `data/recipes.json`. The pages are built ahead
  and rebuilt at most once an hour, so a change in the database shows within an hour (or at once,
  with a redeploy). Each recipe is written in English, with its Spanish words in `translations.es`
  (one entry per ingredient, step and prep line, in the same order); `recipes/localize.ts` picks
  the page's language and translates the unit names.
- colectivos.ivanlewin.com: the bus map (MapLibre), and its about page (`/about`; each language has
  its own article file). Street and neighborhood names stay as in the data, in Spanish. Its data in
  `public/colectivos/data/` comes from the pipeline in `apps/colectivos`.
- `/resume`: my resume. One data file (`resume-data.ts`) makes the page, the PDF (`/resume/pdf`,
  react-pdf, with the font and the portrait in `assets/resume/`), the Markdown (`/resume/markdown`) and the plain text
  (`/resume/text`).
- envios.ivanlewin.com: package tracking for Andreani, Correo Argentino and OCA (from the old
  mis-envios-frontend and mis-envios-backend repos). The browser asks `/track?courier=…&code=…`,
  which asks the courier and gives one shape (`shipments.ts`), with the couriers' words in Spanish.
  Andreani: the API behind andreani.com/envio, with the AES key and IV that its page reads from a
  public file (`andreani.ts`). Correo Argentino: the endpoint behind its tracking forms, which
  answers HTML (`correo.ts`). OCA: its e-Pak web service, which answers XML (`oca.ts`). The recent
  numbers stay in the browser (localStorage).
- metar.ivanlewin.com (`/metar` and `/tools/metar` before; they redirect): METARs and TAFs of any airports, from the JSON endpoints behind aviationweather.gov's
  own METAR page (`weather.ts`). The browser asks `/reports?ids=…`, which this server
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
- The home page shows the song that plays on my Spotify, or the last one. The page's HTML has it
  (the page is rebuilt at most once a minute), then the browser asks `/api/spotify` for a newer one.
  `pnpm --filter web spotify:auth` signs in once and keeps the refresh token in Postgres (table
  `spotify_auth`); run it again when the token expires (180 days).
- Next to the song, the home page shows the last film in my Letterboxd diary, from the profile's
  public RSS feed (`utils/letterboxd.ts`; Letterboxd has no public API). The feed is kept for a minute, as is the page.
- `/tools`: the list of tools, with a card for each one that links to its subdomain. To add a tool,
  create `(tools)/tools/<name>/page.tsx` and a `layout.tsx` like the others, add the name and its
  paths to `src/tools.ts`, give it `title` and `summary` messages, and add its subdomain to the
  Vercel project.
- `src/i18n/`: locales and typed messages. `messages/en.ts` is the source; `es.ts` must match its shape.
- `src/components/`: the site's own components (header, page frame, link cards). The header
  has my name (the way home), the pages (`site-pages.ts`; a row of links on wide screens, a menu
  on narrow ones), my GitHub, LinkedIn and X links, a bar, and a gear: the preferences menu
  (language, theme, texture on or off). Every page uses the page frame (`tool-page.tsx`), the
  home page too, with a card per page; the resume and the bus map have their own layouts. A new
  page goes in `site-pages.ts`, with a `summary` for its card.
- `pnpm --filter web texture`: rebuilds the paper textures (`scripts/texture.py`) and prints their tones.
