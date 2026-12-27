# ivanlewin

The monorepo of my personal projects. pnpm workspaces and turbo; Next.js 16, React 19 with the React
Compiler, Tailwind CSS 4 and Base UI.

| Folder             | What it is                                         | Vercel project | URL                                                            |
| ------------------ | -------------------------------------------------- | -------------- | -------------------------------------------------------------- |
| `apps/web`         | My site                                            | ivanlewin.com  | [ivanlewin.com](https://ivanlewin.com)                         |
| `apps/recetas`     | Recipe library (Neon Postgres)                     | recetas        | [recetas.ivanlewin.com](https://recetas.ivanlewin.com)         |
| `apps/experiments` | Small experiments                                  | experiments    | [ivanlewin.com/experiments](https://ivanlewin.com/experiments) |
| `apps/colectivos`  | Bus coverage map of Buenos Aires (static + Python) | colectivos     | [colectivos.ivanlewin.com](https://colectivos.ivanlewin.com)   |
| `packages/ui`      | The design system (`@ivanlewin/ui`)                |                |                                                                |
| `packages/config`  | Shared tsconfig files (`@ivanlewin/config`)        |                |                                                                |

Each app has its own README. The design system's rules are in `packages/ui/DESIGN.md`.

## Commands

Run these at the root. Add `--filter <app>` to run one app's script, such as `pnpm --filter web dev`.

| Command          | What it does                                     |
| ---------------- | ------------------------------------------------ |
| `pnpm dev`       | Starts every app's dev server.                   |
| `pnpm build`     | Builds every app.                                |
| `pnpm typecheck` | Type-checks every package.                       |
| `pnpm lint`      | Runs oxlint (`pnpm lint:fix` applies the fixes). |
| `pnpm fmt`       | Formats with oxfmt.                              |
| `pnpm check`     | Lint, type check and build.                      |

## Conventions

- Shared dependency versions live in the `catalog:` of `pnpm-workspace.yaml`. Upgrade them there.
- Every push to `main` deploys each Vercel project whose folder (or a package it uses) changed.
- `apps/recetas` and `apps/colectivos` keep their own lint rules (their `.oxlintrc.json`) from before
  they joined; the rest use the root rules.
