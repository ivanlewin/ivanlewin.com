# experiments

Small experiments, served at [ivanlewin.com/experiments](https://ivanlewin.com/experiments) (Vercel
project `experiments`, domain experiments.ivanlewin.com). The app has `basePath: "/experiments"`, and
apps/web rewrites `/experiments/*` here.

To add an experiment, create `src/app/<name>/page.tsx` and add it to `EXPERIMENTS` in `src/app/page.tsx`.
Build the UI from `@ivanlewin/ui` (rules: `packages/ui/DESIGN.md`).
