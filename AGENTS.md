<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

---

## Project overview

SakhiScore is a fixture-data-only Next.js/React prototype — a member-facing UI for SHG (Self-Help Group) credit scores, ported from a set of Google Stitch-exported static HTML pages into real App Router pages. There is no backend, no database, no auth. See [`README.md`](README.md) for the full product description, architecture diagram, and honest positioning against real prior art.

## Conventions an agent working in this repo should follow

- **Server/client split on every group-scoped route.** `app/groups/[groupId]/<route>/page.tsx` is always a server component: it `await`s `params` (a `Promise` in Next.js 16), looks the group up with `getGroup(id)` from `lib/fixtures.ts`, and calls `notFound()` if it's missing. All interactivity (`useState`, event handlers, `speechSynthesis`) lives in a co-located `*Client.tsx` component that the server page renders. Don't put `"use client"` directly on a `page.tsx` that needs `params` — follow the existing pattern instead (see `app/groups/[groupId]/score/page.tsx` + `ScoreResultsClient.tsx` for the clearest example).
- **All data lives in `lib/fixtures.ts`.** Don't invent new mock data inline in a component — add it to the typed `GROUPS` array so every page reads from the same source and stays internally consistent.
- **Reuse `components/ui.tsx`** (`Badge`, `Button`, `LinkButton`, `BackLink`, `Brand`, `Card`, `CircularGauge`) instead of rebuilding button/badge/card markup per page. If a new shared pattern emerges across 2+ pages, add it there rather than duplicating.
- **Tailwind v4, no config file.** All design tokens are in the `@theme` block in `app/globals.css`. Add new tokens there, not in a `tailwind.config.ts` (there isn't one — Tailwind v4 is CSS-native config). Keep the `light-` prefix on color tokens; it exists so the original Google Stitch export's class names work unchanged.
- **Fonts and icons load via `<link>` tags in `app/layout.tsx`**, not `next/font/google`. Don't "fix" this to use `next/font` — it's deliberate, to avoid a build-time network dependency in sandboxed environments.
- **`next.config.ts` has `cacheComponents` off on purpose.** Next 16's Cache Components feature (on by default in a fresh scaffold) requires every dynamic `params`/`searchParams` read to be wrapped in `<Suspense>`. For this fixture-driven prototype that ceremony isn't worth it everywhere, so it's turned off at the config level rather than patched page-by-page. Re-enabling it will break the build until every dynamic route is wrapped.
- **Gauges and charts are computed, not hand-drawn.** `CircularGauge` in `components/ui.tsx` derives SVG arc length from `2 * Math.PI * r`; the score-history line chart in `ScoreHistoryClient.tsx` maps fixture points to real coordinates. Don't replace either with a hardcoded SVG path copied from a design tool — that was explicitly avoided when porting from the original static HTML.

## Common commands

```bash
npm install        # install deps
npm run dev         # Turbopack dev server, http://localhost:3000
npm run build        # production build (also runs tsc)
npx tsc --noEmit     # typecheck only, faster than a full build
npx eslint .         # lint
```

## Before considering a change done

1. `npx tsc --noEmit` — must be clean
2. `npx eslint .` — should have zero errors (the only expected warnings are the two `@next/next/no-page-custom-font` / `google-font-display` warnings from the deliberate `<link>`-tag font loading, see above)
3. `npm run build` — must complete and list every route you expect (watch for a route accidentally becoming server-only dynamic `ƒ` vs. static `○` if that matters for the change)
4. If you touched a page with meaningful visual state, actually look at it (screenshot or open it) rather than asserting it renders correctly from reading the code
