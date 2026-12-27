# ivanlewin.com

My personal site: [ivanlewin.com](https://ivanlewin.com).

Next.js 16 (App Router), React 19 with the React Compiler, Tailwind CSS 4 and Base UI. English is served
without a prefix and Spanish under `/es` (`src/proxy.ts`).

## Commands

| Command          | What it does                                             |
| ---------------- | -------------------------------------------------------- |
| `pnpm dev`       | Starts the dev server.                                   |
| `pnpm build`     | Makes the production build.                              |
| `pnpm typecheck` | Generates route types and runs TypeScript.               |
| `pnpm lint`      | Runs oxlint (`pnpm lint:fix` applies the fixes).         |
| `pnpm fmt`       | Formats with oxfmt.                                      |
| `pnpm texture`   | Rebuilds the background textures (`scripts/texture.py`). |

## Layout

- `src/app/[locale]/`: the pages. `src/app/api/`: the cron and proxy route handlers.
- `packages/ui/`: the design system (tokens, primitives, icons). Rules: `packages/ui/DESIGN.md`.
- `src/i18n/`: locales, typed messages (`messages/en.ts` is the source; `es.ts` must match its shape).
- `src/components/`: the site's own components (header, footer, page frame).
