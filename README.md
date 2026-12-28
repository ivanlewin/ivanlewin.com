# ivanlewin

The monorepo of my personal projects. pnpm workspaces and turbo; Next.js 16, React 19 with the React
Compiler, Tailwind CSS 4 and Base UI.

| Folder            | What it is                                                   | Vercel project | URL                                                          |
| ----------------- | ------------------------------------------------------------ | -------------- | ------------------------------------------------------------ |
| `apps/web`        | My site: resume, tools, recipes, bus map, METAR, more         | ivanlewin.com  | [ivanlewin.com](https://ivanlewin.com)                       |
| `apps/colectivos` | The bus map's data pipeline (Python)                         |                | [ivanlewin.com/colectivos](https://ivanlewin.com/colectivos) |
| `packages/ui`     | The design system (`@ivanlewin/ui`)                          |                |                                                              |
| `packages/config` | Shared tsconfig files (`@ivanlewin/config`)                  |                |                                                              |

Each app has its own README. The design system's rules are in `packages/ui/DESIGN.md`.

## Commands

Run these at the root. Add `--filter <app>` to run one app's script, such as `pnpm --filter web dev`.

| Command          | What it does                                     |
| ---------------- | ------------------------------------------------ |
| `pnpm dev`       | Starts the site's dev server (localhost:3000).   |
| `pnpm build`     | Builds the site.                                 |
| `pnpm typecheck` | Type-checks every package.                       |
| `pnpm lint`      | Runs oxlint (`pnpm lint:fix` applies the fixes). |
| `pnpm fmt`       | Formats with oxfmt.                              |
| `pnpm check`     | Lint, type check and build.                      |

## Conventions

- Shared dependency versions live in the `catalog:` of `pnpm-workspace.yaml`. Upgrade them there.
- Every push to `main` deploys each Vercel project whose folder (or a package it uses) changed.
- The recipes (`/recetas`) and the bus map (`/colectivos`) are pages of `apps/web`. The map's data
  comes from the Python pipeline in `apps/colectivos`, which writes `apps/web/public/colectivos/data`.
- The resume (`/resume`) is a page of `apps/web` too, with PDF, Markdown and plain text versions.
- The tools (`/tools`, with the old experiments such as the speedometer), the METAR page (`/metar`),
  the Oscars ballot (`/oscars`) and the reading list (`/readinglist`) are pages of `apps/web`.
- The old subdomains `recetas.`, `colectivos.`, `resume.`, `experiments.`, `metar.`,
  `oscars.` and `readinglist.ivanlewin.com`
  redirect to those pages, and so do the old `/experiments` paths.
