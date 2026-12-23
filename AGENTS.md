<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
<<<<<<< HEAD
=======

---

# Project guide for agents

## 📋 Overview

| | |
|---|---|
| **What it is** | A fixture-data-only Next.js/React prototype — a member-facing UI for SHG (Self-Help Group) credit scores |
| **Origin** | Ported from a set of Google Stitch-exported static HTML pages into real App Router pages |
| **Backend** | None — `lib/fixtures.ts` is the entire data layer |
| **Auth** | None — `/login` and `/login/verify` exist as UI only, no real session |
| **Full product docs** | See [`README.md`](README.md) for the product description, feature table, and honest positioning against real prior art |

## 🏗 Architecture at a glance

![SakhiScore architecture](assets/architecture.png)

Every group-scoped route is a **server page that hands typed data to a client component** — see the pattern table below before writing a new route.

| Layer | Lives in | Owns |
|---|---|---|
| Routing & lookup | `page.tsx` (server component) | `await params`, `getGroup(id)`, `notFound()` |
| Interactivity | `*Client.tsx` (client component) | `useState`, tabs, forms, `speechSynthesis` |
| Shared UI | [`components/ui.tsx`](components/ui.tsx) | `Badge`, `Button`, `LinkButton`, `BackLink`, `Brand`, `Card`, `CircularGauge` |
| Design tokens | [`app/globals.css`](app/globals.css) | The single Tailwind v4 `@theme` block |
| Data | [`lib/types.ts`](lib/types.ts), [`lib/fixtures.ts`](lib/fixtures.ts) | `Group`/`Member`/etc. types, the `GROUPS` array, `getGroup()` |

## ✅ Conventions to follow

| Convention | Do this | Don't do this |
|---|---|---|
| **Server/client split** | Keep `params` lookup + `notFound()` in `page.tsx`; put all `useState`/interactivity in a co-located `*Client.tsx` (see `app/groups/[groupId]/score/page.tsx` + `ScoreResultsClient.tsx` for the clearest example) | Put `"use client"` directly on a `page.tsx` that needs `params` |
| **Data** | Add new mock data to the typed `GROUPS` array in `lib/fixtures.ts` | Invent inline mock data inside a component |
| **Shared UI** | Reuse `Badge`/`Button`/`LinkButton`/`BackLink`/`Brand`/`Card`/`CircularGauge` from `components/ui.tsx`; add a new shared pattern there once it appears on 2+ pages | Duplicate button/badge/card markup per page |
| **Styling** | Add new design tokens to the `@theme` block in `app/globals.css`; keep the `light-` prefix on color tokens | Create a `tailwind.config.ts` (there isn't one — Tailwind v4 is CSS-native config) |
| **Fonts/icons** | Leave them loading via `<link>` tags in `app/layout.tsx` | "Fix" this to use `next/font/google` — it's deliberate, to avoid a build-time network dependency in sandboxed environments |
| **`next.config.ts`** | Leave `cacheComponents` off | Re-enable it without wrapping every dynamic `params`/`searchParams` read in `<Suspense>` first — it will break the build |
| **Gauges/charts** | Compute SVG arcs/coordinates from real values (`2 * Math.PI * r`, fixture points mapped to coordinates) | Hardcode an SVG path copied from a design tool |

## 💻 Common commands

| Command | Purpose |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Turbopack dev server at `http://localhost:3000` |
| `npm run build` | Production build (also runs `tsc`) |
| `npx tsc --noEmit` | Typecheck only — faster than a full build |
| `npx eslint .` | Lint |

## 🔍 Before considering a change done

| Step | Command | Must show |
|---|---|---|
| 1. Typecheck | `npx tsc --noEmit` | No output / zero errors |
| 2. Lint | `npx eslint .` | Zero errors (only expected warnings: `@next/next/no-page-custom-font` and `google-font-display`, from the deliberate `<link>`-tag font loading) |
| 3. Build | `npm run build` | Completes, lists every route you expect (watch for a route unexpectedly flipping from static `○` to dynamic `ƒ`) |
| 4. Look at it | Screenshot or open the page in a browser | Don't assert a visual change renders correctly from reading the code alone |
>>>>>>> e7fc8a23b4f9b31916e70e6a42439f233a9c7af6
