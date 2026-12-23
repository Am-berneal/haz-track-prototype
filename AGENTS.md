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

# Project guide for agents

## 📋 Overview

| | |
|---|---|
| **What it is** | Haz-Track — a road-hazard reporting and agency-accountability prototype for the Online Road Safety Hackathon 2027 (IIT Madras) |
| **Backend** | Real: Next.js API routes (`app/api/*`) backed by a server-side SQLite file (`lib/db.ts`, via Node's built-in `node:sqlite`) |
| **Auth** | None — there is no login/session system; "My Reports" uses a per-browser anonymous id (`lib/anonId.ts`), not a real account |
| **Full product docs** | See [`README.md`](README.md) for the product description, feature table, and honest positioning against real prior art |

## 🏗 Architecture at a glance

![Haz-Track architecture](docs/assets/architecture.png)

| Layer | Lives in | Owns |
|---|---|---|
| Pure domain logic | [`lib/logic.ts`](lib/logic.ts) | Status transitions, `createReport`, `createNearMissReport`, `computeAgencyStats` |
| Persistence | [`lib/db.ts`](lib/db.ts) | SQLite reads/writes, seeding from `lib/fixtures.ts` |
| HTTP boundary | `app/api/**/route.ts` | Request parsing/validation, calling into `lib/db.ts` |
| Client data access | [`lib/apiClient.ts`](lib/apiClient.ts) | `fetch` wrappers used by every page |
| Shared UI | `components/*.tsx` | `NavBar`, `PageTransition`, `ReportCard`, `StatusBadge`, `LanguageSwitcher` |
| i18n | [`lib/i18n/`](lib/i18n) | English/Hindi dictionaries, enforced complete by `translations.test.ts` |

## ✅ Conventions to follow

| Convention | Do this | Don't do this |
|---|---|---|
| **Data** | Add new mock/seed data to `lib/fixtures.ts`, typed against `lib/types.ts` | Invent inline mock data inside a component |
| **Backend changes** | Add the pure logic to `lib/logic.ts` + a test, then wire it through `lib/db.ts` and an API route | Put business rules directly in a route handler or page |
| **i18n** | Add a key to **both** `en` and `hi` in `lib/i18n/translations.ts` | Hardcode UI copy as a string literal in a page |
| **Styling** | Use the maroon/gold tokens already in `app/globals.css` (`@theme inline` block) | Introduce a new ad hoc color |
| **Navigation** | Add new routes to `components/NavBar.tsx`'s `NAV_ITEMS` | Ship a page with no way to reach it from the UI |

## 💻 Common commands

| Command | Purpose |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Turbopack dev server at `http://localhost:3000` |
| `npm run build` | Production build (also runs `tsc`) |
| `npm test` | Run the Vitest suite |
| `npx eslint .` | Lint |

## 🔍 Before considering a change done

| Step | Command | Must show |
|---|---|---|
| 1. Typecheck | `npx tsc --noEmit` | No output / zero errors |
| 2. Test | `npm test` | All tests passing |
| 3. Lint | `npx eslint .` | Zero errors |
| 4. Build | `npm run build` | Completes, lists every route you expect |
| 5. Look at it | Screenshot or open the page in a browser | Don't assert a visual change renders correctly from reading the code alone |
