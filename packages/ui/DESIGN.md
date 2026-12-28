# Design system

Tokens, primitives and taste rules for the apps in this repository, modeled on Endless (`~/endless/endless/packages/ui`,
`docs/frontend/DESIGN.md`). Read this before you build or change UI. The why matters more than the rule.

## Stack

- Tailwind v4, configured in CSS only: `styles.css` holds the tokens (`@theme inline`, `:root`, `.dark`).
- Base UI (`@base-ui/react`) for behavior that is hard to get right: menus, tabs, radios.
- Local helpers replace small packages: `cx`/`cn`/`variants` in `utils.ts` (for `clsx` and
  `class-variance-authority`), `theme.tsx` (for `next-themes`), inline SVG in `icons.tsx` (for an icon package).
- One file per primitive. Import it directly (`@ivanlewin/ui/button`); there is no barrel file.
- An app imports `@ivanlewin/ui/styles.css` after `@import "tailwindcss"`, and lists `@ivanlewin/ui` in
  `transpilePackages` (the package ships TypeScript source).

## Tokens

- Use semantic tokens only (`bg-background`, `text-muted-foreground`, `border-border`), never raw colors.
- An app can set `--texture` (a background image). ivanlewin.com does; `--background` is that texture's
  mean tone (`pnpm --filter web texture` prints it).
- Dark mode is the `.dark` class on `<html>`, set before paint by `ThemeScript`.
- Check every visual change in light and in dark.

## Taste rules

- Neutral by default. Color only where it means something (destructive, invalid). Never on hover.
- Mute with `text-muted-foreground`, never with opacity. Text has two tones.
- No pills on buttons, inputs or menus: use the radius scale. Nested corners: inner = outer − padding
  (`rounded-concentric`).
- No gradients, glow, blur or translucent surfaces. Shadows are subtle; only the top layer has one.
- No card inside a card. A border or background that means nothing goes.
- Sentence case everywhere. No uppercase labels, no `tracking-tight`, never below `text-xs`.
- One page title style (`text-2xl font-semibold`), one section heading style (`text-sm font-medium`).
- Zero layout shift: reserve space, keep a stable scrollbar gutter.
- The hit area is as large as possible: the whole card is the link.
- A text link to another site is an `ExternalLink`: it opens a new tab and ends in the external-link
  arrow. Icon-only links (the footer's brand marks) need no arrow.
- Motion is fast (≤200 ms), opacity-based and interruptible. Popups open at once and fade out. Nothing
  animates on cold load except a landing page's hero.
- A primitive takes `variant` and `size` for its look; `className` only places it.
- Navigate up with breadcrumbs, never a back arrow.
- One focus ring: the `focus-ring` utility (`focus-ring-inset` inside a popup or a scrolling track).
