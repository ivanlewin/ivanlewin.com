# web

[ivanlewin.com](https://ivanlewin.com) (Vercel project `ivanlewin.com`, root directory `apps/web`).

English is served without a prefix and Spanish under `/es` (`src/proxy.ts`). The site also rewrites
`/experiments/*` to apps/experiments and `/resume/*` to the resume project, and redirects the old
`recetas.` and `colectivos.` subdomains to their pages (`next.config.ts`).

- `src/app/[locale]/(site)/`: the pages that scroll, with the footer. `(app)/`: the full-screen
  apps (the bus map). `src/app/api/`: the cron and proxy route handlers.
- `/recetas`: the recipe library. Recipes are JSON documents in Neon Postgres (`DATABASE_URL`, see
  `.env.example`); `pnpm --filter web db:seed` loads `data/recipes.json`.
- `/colectivos`: the bus map (MapLibre), in Spanish in both locales. Its data in
  `public/colectivos/data/` comes from the pipeline in `apps/colectivos`.
- `src/i18n/`: locales and typed messages. `messages/en.ts` is the source; `es.ts` must match its shape.
- `src/components/`: the site's own components (header, footer, page frame).
- `pnpm --filter web texture`: rebuilds the paper textures (`scripts/texture.py`) and prints their tones.
