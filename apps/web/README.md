# web

[ivanlewin.com](https://ivanlewin.com) (Vercel project `ivanlewin.com`, root directory `apps/web`).

English is served without a prefix and Spanish under `/es` (`src/proxy.ts`). The site also rewrites
`/experiments/*` to apps/experiments and `/resume/*` to the resume project (`next.config.ts`).

- `src/app/[locale]/`: the pages. `src/app/api/`: the cron and proxy route handlers.
- `src/i18n/`: locales and typed messages. `messages/en.ts` is the source; `es.ts` must match its shape.
- `src/components/`: the site's own components (header, footer, page frame).
- `pnpm --filter web texture`: rebuilds the paper textures (`scripts/texture.py`) and prints their tones.
