# Recetas

A focused recipe library built with Next.js, React, TypeScript, and Neon Postgres. Production: https://recetas.ivanlewin.com. Vercel project: `ivanlewin/recetas`. Neon resource: `recetas-db`, Free plan, São Paulo region.

## Local development

1. Install dependencies with `pnpm install`.
2. Run `vercel env pull .env.local --scope ivanlewin` to retrieve the linked database configuration, or copy `.env.example` and set `DATABASE_URL`.
3. Run `pnpm db:seed` and `pnpm dev`.

The application reads recipes from Postgres on the server; credentials never enter the browser. All environment variables are defined in `src/config/envs.ts`, the only file allowed to read the process environment. Required values are validated when accessed; optional values have explicit fallbacks. The public application has no database write endpoints. Checkoffs are saved in local storage on the current device. Batch size and units apply to ingredients; equipment sizes and cooking times remain the recipe's original guidance. Cup conversions are ingredient-specific; ingredients without an explicit conversion remain in their original units.

## Growing the library

Add a recipe to `data/recipes.json`, then run `pnpm db:seed`. The seed script creates the table if needed and upserts by recipe ID; it never deletes existing recipes. The `document` JSONB column contains the full recipe, while `id`, `title`, `category`, and `sort_order` support lookup and ordering.

Each step has a zero-based `column` and inclusive ingredient row range (`start`, `end`). Steps in the same column must not overlap. This supports branches such as preparing the egg separately from the scone dough. Keep original author and source links with every recipe.

## Verification and deployment

Run `pnpm test` and `pnpm build`. For browser checks, start the app, run `pnpm exec playwright install chromium` once, then `pnpm test:e2e`. Set `TEST_BASE_URL` to test a deployed site. The suite covers search, filters, serving scaling, cup conversions, saved progress, cooking mode, theme persistence, mobile overflow, print visibility, and missing recipes.

Deploy with `vercel --prod --scope ivanlewin`. The Postgres connection is supplied by the linked Neon integration. Database failures show a retry page rather than serving seed data silently. Vercel deployment history provides application rollback; the seed file provides a reproducible copy of the initial library. This repository does not provide an administrative editor, cross-device progress sync, recipe conversion AI, or user accounts.
