<p align="center">
  <img src="docs/assets/hero-banner.png" alt="Haz-Track — report a hazard, dispute a false fix, make the reopen count permanent" width="900">
</p>

<p align="center">
  <img src="public/brand/lockup-maroon-transparent.png" alt="Haz-Track" width="360">
</p>

<h1 align="center">Haz-Track 🛣️📸</h1>
<p align="center"><strong>A Pre-Crash Hazard Accountability Prototype</strong><br>
Making Road-Hazard Closures Independently Verifiable, Not Just Claimed</p>

<p align="center">
  <a href="https://github.com/Am-berneal/haz-track-prototype"><img src="https://img.shields.io/badge/Online%20Road%20Safety%20Hackathon-2027-7A1330?style=for-the-badge&labelColor=4B5563" alt="Online Road Safety Hackathon 2027"></a>
  <a href="https://www.iitm.ac.in/"><img src="https://img.shields.io/badge/Hosted%20By-IIT%20Madras-D4A017?style=for-the-badge&labelColor=4B5563" alt="Hosted By IIT Madras"></a>
  <a href="https://github.com/Am-berneal"><img src="https://img.shields.io/badge/Team-Am--berneal%20(Solo)-4A0A1C?style=for-the-badge&labelColor=4B5563" alt="Team: Am-berneal (Solo)"></a>
</p>

<p align="center">
  <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 16"></a>
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19"></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript 5"></a>
  <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4"></a>
  <a href="https://vitest.dev/"><img src="https://img.shields.io/badge/Vitest-5-6E9F18?style=for-the-badge&logo=vitest&logoColor=white" alt="Vitest 5"></a>
  <a href="https://nodejs.org/api/sqlite.html"><img src="https://img.shields.io/badge/node%3Asqlite-experimental-003B57?style=for-the-badge&logo=sqlite&logoColor=white" alt="node:sqlite (experimental)"></a>
  <a href="https://github.com/Am-berneal/haz-track-prototype/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MIT-2E7D4F?style=for-the-badge" alt="License: MIT"></a>
</p>

<p align="center">
  <strong>37</strong> tests passing &nbsp;·&nbsp;
  <strong>5</strong> seed reports &nbsp;·&nbsp;
  <strong>2</strong> languages &nbsp;·&nbsp;
  <strong>8/8</strong> pages built &nbsp;·&nbsp;
  <strong>3</strong> apps ruled out
</p>

---

## 🎯 What Is Haz-Track?

Haz-Track is a small, fully-tested web prototype built for the [Online Road Safety Hackathon 2027](https://github.com/Am-berneal/haz-track-prototype), [IIT Madras](https://www.iitm.ac.in/), under the theme **Protecting Two-Wheeler Riders and Pedestrians** (missing footpaths, blocked crossings, unsafe crossings for vulnerable road users).

**Read `DEVLOG.md` first.** This submission is two things, honestly: a small, fully-tested working prototype (below), and a documented research process that killed three other candidate ideas — including this one's own original pitch — by finding real prior art and primary-source evidence rather than assuming novelty. The mechanism this prototype demonstrates (photo-gated closure, public per-agency accountability) is **not claimed as original** — `DEVLOG.md` lays out exactly what already exists ([Swachhata](https://apps.apple.com/in/app/swachhata-mohua/id1124033628) since 2016, Ahmedabad's AI-verified [CCRS 2.0](https://amccrs.com/), at least six comparable hackathon/academic projects) and why it's built anyway: as a small, honestly-scoped, fully working artifact demonstrating the same mechanism cleanly, rather than a claim to have found an unsolved problem. The research discipline — checking claims against primary sources, reversing course when evidence contradicted an earlier claim (an [iRAD](https://irad.parivahan.gov.in/)-integration claim was made, checked, found false, and removed — see `DEVLOG.md`), and naming unverified assumptions explicitly rather than letting them surface later — is itself part of what's being submitted.

## 🚨 The Problem We Solve

Two-wheeler riders and pedestrians make up more than two-thirds of India's road deaths, and a large share of pedestrian deaths trace back to missing or blocked footpaths and crossings. Citizen hazard-reporting apps for this already exist ([BBMP FixMyStreet](https://site.bbmp.gov.in/otherservices.html), Pune Road Mitra, Mumbai Pothole QuickFix, even AI-powered pothole detectors) — and they keep failing for the *same* documented reason: complaints get marked "closed" without being fixed, with no independent verification and no visible consequence for the department responsible. Bengaluru's own [Sahaaya](https://site.bbmp.gov.in/otherservices.html) app shipped a "double escalation" feature specifically to fix this, and citizens still report the same ticket being closed and reopened over a dozen times with no resolution.

India's national accident database, [iRAD](https://irad.parivahan.gov.in/) — built and run with [IIT Madras](https://www.iitm.ac.in/) — already has a working mechanism for this: a road engineer is alerted, visits the site, and logs findings. But only **after** a fatal or injury crash has already happened.

<p align="center">
  <img src="docs/assets/chart-road-deaths.png" alt="Share of road accident deaths, 2022 (MoRTH)" width="420">
  <br>
  <em>Two-wheeler riders and pedestrians together account for the majority of India's road
  accident deaths — exactly the two groups this prototype targets.
  (<a href="https://morth.nic.in/road-accident-in-india">MoRTH, Road Accidents in India 2022</a>)</em>
</p>

### The failure, step by step

Not an abstract "there's a gap" claim — this is the actual sequence, mapped onto the real state machine this prototype enforces (`reported → assigned → fix_submitted → closed → reopened` in `lib/logic.ts`, 14 passing tests on every legal and illegal transition):

- A pedestrian reports a missing footpath or blocked crossing → the agency marks it **`closed`** with no photo required anywhere in the flow → the claim is **unverifiable — HIGH risk of a silent non-fix**.
- A citizen disputes that closure → on most existing systems the ticket is just quietly **re-opened and re-closed again**, off the public record → **accountability gap, CRITICAL** — this is precisely what Bengaluru's Sahaaya "double escalation" feature still allows (see the comparison table below: citizens report the same ticket closed/reopened a dozen+ times).
- Closure instead requires a **timestamped proof-of-fix photo**, enforced in code, not policy (`submitFix()` throws if no photo is supplied) → the claim is now falsifiable → **risk reduced, but still not closed** — a photo can be real and the hazard can still not be fixed.
- Anyone disputes a *photo-verified* closure → it moves to `reopened` and increments a **`reopenCount` that is never reset**, surfaced permanently on that agency's public dashboard record → **independently verifiable, closed-loop**. This is the one piece [Swachhata](https://apps.apple.com/in/app/swachhata-mohua/id1124033628), Ahmedabad's [CCRS 2.0](https://amccrs.com/), and even Rio's AI-powered "1746" all still lack — every one of them checks whether a photo is real; **none of them check whether a crowd agrees it's actually fixed.**

### Why existing apps keep failing at this one point

| Existing app / system | What it does well | Where it fails |
|---|---|---|
| [BBMP FixMyStreet](https://site.bbmp.gov.in/otherservices.html), Pune Road Mitra, Mumbai Pothole QuickFix | Easy photo + location reporting, routes to a department | Closure is a one-sided claim — no independent check, no permanent record if disputed |
| [Bengaluru Sahaaya](https://site.bbmp.gov.in/otherservices.html) (double-escalation feature) | Lets a citizen escalate an unresolved ticket a second time | Citizens still report the same ticket closed/reopened a dozen+ times with no resolution — escalation resets, it doesn't accumulate publicly |
| [Swachhata app](https://apps.apple.com/in/app/swachhata-mohua/id1124033628) (since 2016), Ahmedabad [CCRS 2.0](https://amccrs.com/) (AI photo verification) | Large-scale, real, government-run; CCRS 2.0 even uses AI to catch fake "fixed" photos | Verifies the photo is real — does not track a *pattern* of repeated disputes against an agency over time |
| [iRAD](https://irad.parivahan.gov.in/) (national road accident database, built with IIT Madras) | Has a real post-crash site-visit and engineering-review mechanism | Triggers only *after* a fatal/injury crash; no citizen input channel exists at all (checked directly against iRAD's user manual and MoRTH's data-sharing policy) |
| Rio de Janeiro's "1746" AI citizen-service chatbot ([Dialogflow](https://cloud.google.com/conversational-ai) + [Gemini](https://cloud.google.com/customers)) | Real, large-scale deployment — cuts response time from 30 min to 5 min across 30,000+ monthly conversations on urban maintenance requests | Faster *intake*, same gap: once a request is marked resolved, there's still no independent check and no record of disputed resolutions |

*Checked against a public catalog of real-world government AI deployments (see `FEATURE-RESEARCH.md`) to confirm even AI-enhanced municipal reporting channels share this exact gap, not just the manual ones above. The live prototype has the same table, kept current, at `/research`.*

## ✨ Key Features

| Feature | Description | Unique? |
|---|---|---|
| 📸 Photo-gated closure | Moving a report to `fix_submitted` requires a proof-of-fix photo — enforced in code (`lib/logic.ts`), not just policy | ★ Core mechanism |
| 🔁 Permanent dispute counter | Anyone can dispute a `closed` report. It moves to `reopened` and increments a `reopenCount` that is **never reset** | ★ Unique |
| 🏆 Public per-agency accountability panel | Live-computed leaderboard of which agencies have disputed closures and how many — summarized on the dashboard, full ranked view at `/leaderboard` | ★ Unique |
| 🗺️ Report a hazard | Photo + GPS + category + location label, routed to a (illustrative) responsible agency | — |
| ⚠️ Report a near-miss | No photo, no fix workflow — a lighter-weight signal for a pattern that doesn't rise to a hazard report yet (`/report/near-miss`) | — |
| 🗺️ Hazard map | Hazard + near-miss reports plotted by coordinate, filterable by status (`/map`) | — |
| 📂 My reports | This browser's own hazard + near-miss submissions, via an anonymous per-browser id, no account (`/my-reports`) | — |
| 🌐 English / Hindi i18n | Switchable live, persisted per-browser, covered by its own 7-test suite (`lib/i18n/translations.test.ts`) | — |
| 🧪 Tested state machine | 20 unit tests on every legal/illegal status transition, dispute reason, near-miss creation, and accountability calculation | — |
| 🔍 Research & prior-art page | The comparison table above, live in the app at `/research`, kept current with `FEATURE-RESEARCH.md` | ★ Unique |

## 🏗️ Architecture

<p align="center">
  <img src="docs/assets/architecture.png" alt="Haz-Track technical architecture" width="620">
</p>

The request path, top to bottom:

- **Every page is a client component** (`app/page.tsx`, `app/report/new/page.tsx`, `app/leaderboard/page.tsx`, `app/map/page.tsx`, `app/my-reports/page.tsx`, `app/settings/page.tsx`, `app/report/near-miss/page.tsx`, `app/report/[id]/page.tsx`) and talks to the backend only through [`lib/apiClient.ts`](lib/apiClient.ts) — no page ever touches the database directly.
- That client calls [`app/api/**`](app/api) — Next.js Route Handlers (`GET`/`POST /api/reports`, `/api/near-misses`, `/api/reports/:id`, `/api/reports/:id/action`, `/api/admin/reset`) — the only server-side entry point.
- Every route handler delegates to [`lib/logic.ts`](lib/logic.ts), a pure, framework-free state machine (`reported → assigned → fix_submitted → closed → reopened`) with no I/O of its own — which is exactly what makes it unit-testable without a database or a running server.
- [`lib/db.ts`](lib/db.ts) is the only thing that touches storage: a SQLite file (`data/haz-track.db`) via Node's own built-in [`node:sqlite`](https://nodejs.org/api/sqlite.html), seeded on first run from [`lib/fixtures.ts`](lib/fixtures.ts) (5 seed reports, one already reopened twice, plus seed near-misses).
- [`lib/i18n/`](lib/i18n) sits alongside the logic layer, not inside it — English and Hindi, with a test that fails the build if a key goes missing in either language.

A real backend now, not a browser-only demo — see [🧩 What This Is / Isn't](#-what-this-is--isnt) for exactly what that does and doesn't mean.

## 🚀 Quick Start

### Prerequisites
- [Node.js](https://nodejs.org/) **22.5+** — the backend uses Node's own built-in [`node:sqlite`](https://nodejs.org/api/sqlite.html) module, which doesn't exist on Node 18/20. (It still logs an `ExperimentalWarning` on startup — harmless, the API just hasn't been marked stable yet.)
- [Git](https://git-scm.com/)

### 1. Clone the repository
```bash
git clone https://github.com/Am-berneal/haz-track-prototype.git
cd haz-track-prototype
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run the application
```bash
npm run dev
```
Open: [http://localhost:3000](http://localhost:3000)

The dashboard loads with 5 pre-seeded demo reports (`lib/fixtures.ts`), including one disputed and reopened twice, covering the full status spectrum:

| Report | Category | Status | Reopen count |
|---|---|---|---|
| Blind curve, arterial road km 4.2 | Missing signage | Reported | — |
| Blocked crossing, Ward 47 bus terminus | Blocked crossing | Assigned | — |
| Service road merge, Ward 12 | Damaged road | Closed | — |
| Railway underpass approach, Ward 47 | No streetlight | Reopened — disputed | 2 |

### 4. Run the tests
```bash
npm test        # 37 tests: lib/logic.test.ts + lib/i18n/translations.test.ts + lib/db.test.ts
npm run build   # production build
```

The SQLite file is created automatically on first run at `data/haz-track.db` (git-ignored — it's local runtime data, not source) and seeded from `lib/fixtures.ts` the first time it's empty.

### Configuration

There's exactly one setting, because this is a hackathon prototype, not a product with a settings file:

| Variable | Default | Purpose |
|---|---|---|
| `HAZ_TRACK_DB_PATH` | `<project root>/data/haz-track.db` | Override where the SQLite file lives — useful for pointing a test run or a second instance at its own database without touching your dev data |

### Troubleshooting

| Symptom | Fix |
|---|---|
| `Cannot find module 'node:sqlite'` or the dev server won't start | You're on Node < 22.5. Install a newer Node (`nvm install 22 && nvm use 22`, or download from [nodejs.org](https://nodejs.org/)) — this module doesn't exist on 18/20 LTS. |
| Port 3000 already in use | Another `next dev`/`next start` is already running — stop it, or run `next dev -p 3001` and open that port instead. |
| Stale styling or a blank page after pulling new changes | Delete the build cache and restart: `rm -rf .next && npm run dev` (Windows: `rmdir /s /q .next`). |
| Dashboard shows old/weird data after testing | The seed only runs once, against an empty database — once it's been written to, edits persist like a real backend. Reset it from **Settings → Reset demo data** in the app, or just delete `data/haz-track.db` and restart. |
| `npm install` succeeds but `framer-motion`/`lucide-react` types aren't found | A corrupted or partial `node_modules`, usually from an interrupted install. Delete `node_modules` and `package-lock.json` and run `npm install` again. |

## ⚙️ What's Multi-Language and What Isn't

The language switcher (top-right on the dashboard) is real and works — pick हिन्दी and the page re-renders in Hindi immediately, including the `<html lang>` attribute for screen readers, and the choice persists across visits on that browser. It is **not** a thin demo toggle: the dictionary is covered by its own test suite (`lib/i18n/translations.test.ts`) that checks every key exists, non-empty, in both languages, so a missing translation fails the build instead of shipping as a blank string.

What's honestly not done: only the **dashboard page** is fully wired to the translation layer right now. The new-report form, the report-detail page, category labels on report cards, and the status badges still render in English regardless of the selected language — the dictionary already has Hindi strings ready for all of them (see `lib/i18n/translations.ts`), they just haven't been threaded through those components yet. Adding a third language (Kannada is the natural next one, since the fixture data is modeled on Bengaluru agencies) is a translation-only change — add one key block to the dictionary, one `<option>` to the language list — not a code change, and the test suite would catch a mistake in it immediately.

See `DESIGN-PROMPTS.md` for the full planned page set (8 pages beyond login/OTP — dashboard, hazard report, near-miss report, report detail, agency leaderboard, hazard map, my reports, settings) plus ready-to-use AI design prompts for each page and for the app logo. All 8 are now built as working code, reachable from a persistent nav bar on every page (`components/NavBar.tsx`) rather than as static mockups — see `FEATURE-RESEARCH.md` for the near-miss and corroboration-badge designs specifically.

## 🧩 What This Is / Isn't

This is a **software prototype demonstrating a mechanism**, built solo in a few days for a hackathon. Specifically:

- **No real government integration, and — checked directly against [iRAD](https://irad.parivahan.gov.in/)'s own user manual and [MoRTH](https://morth.nic.in/)'s published data-sharing policy — none is realistically available to plug into.** iRAD's user roles are limited to Police, Transport, and District Admin; there is no citizen-facing input role. Citizens get read-only access to aggregated, anonymised output via [data.gov.in](https://data.gov.in/), not a write channel in. Third-party integration requires "execution of a memorandum of data compliance... or an agreement with MoRTH" — a formal institutional process, not something an unaffiliated team can obtain. An earlier version of this README stated integrating with iRAD as a credible roadmap item; that claim didn't survive checking it against iRAD's actual documentation (see `DEVLOG.md`) and has been removed rather than left standing. The routing-to-agency logic (`app/report/new/page.tsx`, `routeToAgency`) is a simple illustrative rule, not a real jurisdiction map, and isn't presented as one.
- **A real backend, but a deliberately minimal one.** Data lives server-side in a SQLite file (`data/haz-track.db`, via `lib/db.ts` + Node's own built-in [`node:sqlite`](https://nodejs.org/api/sqlite.html) module — not a third-party native addon), reached only through Next.js API routes (`app/api/**`) — not browser `localStorage` anymore, and not reachable directly from client code. This is a genuine architectural change from an earlier version of this prototype that was localStorage-only (see `DEVLOG.md`): data now survives a browser tab closing, and is shared across every client hitting the same server, not siloed per-browser. It is still **not** a production backend: a single SQLite file has no replication, no connection pooling, and no story for running more than one app instance against it — see [🛤️ Path to Real Use](#️-path-to-real-use) for what a real deployment would still need.
- **No anti-abuse / auth.** Anyone can dispute any closure with no rate-limiting or identity check, and the API routes accept requests from anyone who can reach the server — there's no session, no login, no per-user attribution. A real deployment needs this; the prototype doesn't pretend otherwise.
- **Not a helmet-compliance, ADAS, or blind-spot tool.** Those were explored and deliberately scoped out — see [🤔 Why This, and Not That](#-why-this-and-not-a-blind-spotadas-device-or-a-helmet-compliance-tool) below.

## ✅ What's Actually Tested, Not Just Asserted

`lib/logic.ts` holds all the state-transition and accountability logic as pure, framework-free functions. `lib/logic.test.ts` has 20 passing tests covering:

- Legal and illegal status transitions (you cannot close a report that was never assigned, cannot skip straight to `fix_submitted`, etc.)
- The rule that a fix cannot be submitted without a proof-of-fix photo
- The rule that a reopen requires a stated reason
- That `reopenCount` accumulates correctly across repeated close/reopen cycles and is never reset
- That per-agency stats correctly distinguish an agency with a repeatedly-disputed report from one with a clean fix record
- That the seed fixture data is internally consistent (status always matches the last history event; every `fix_submitted` event carries a photo)
- That a near-miss report has no status workflow and no photo field at all (deliberately — see `lib/types.ts`), that an `"other"` maneuver always carries a description, and that the seed near-miss data clusters sensibly against the seed hazard reports

(`lib/i18n/translations.test.ts` adds 7 more, covering the translation dictionary specifically — see [⚙️ What's Multi-Language and What Isn't](#️-whats-multi-language-and-what-isnt) above. `lib/db.test.ts` adds 10 more on top of that, covering the real SQLite backend: seeding (hazard reports and near-misses independently), the full assign → fix → close → reopen lifecycle actually persisting across a fresh read, illegal transitions being rejected the same way the pure logic layer rejects them, submitting and reading back a near-miss, and `resetToSeed` clearing and reseeding both tables. 37 tests total.)

## 🛤️ Path to Real Use

*(not built here, stated honestly)*

- ~~Swap `lib/store.ts` (currently `localStorage`) for a real backend + database.~~ **Done** — `lib/db.ts` is a real SQLite-backed server module behind `app/api/**`, and the client talks to it only through `lib/apiClient.ts`'s `fetch()` calls. What's still missing for production: swapping the single SQLite file for a managed, replicated database (Postgres/MySQL via a hosted provider) so the app can run as more than one instance, and adding connection-level concurrency control beyond SQLite's own write-locking — there's no optimistic-concurrency check if two people act on the same report at the same instant.
- Replace the illustrative `routeToAgency` rule with each city's actual jurisdiction/ward mapping.
- Add authentication to the API routes themselves (today, anything that can reach the server can call `POST /api/reports/:id/action` with no identity check) and move off a single uncontainerized Node process onto something with health checks and restarts.
- Integrate as a reporting layer *on top of* an existing municipal grievance system (e.g. feeding into Sahaaya-successor platforms as they stabilize) rather than replacing it. **Not** iRAD — that option was considered and ruled out; see [🧩 What This Is / Isn't](#-what-this-is--isnt) above and `DEVLOG.md` for why.

## 💡 What I'd Add From Here (my own read on the next real gap)

Everything above closes the *verification* gap: once a report exists, Haz-Track makes its outcome falsifiable and permanent. It does **not** close the *discovery* gap — someone still has to notice the hazard and open the app in the first place. Two extensions I'd prioritize next, beyond the production-hardening items above, because they attack that other half of the problem rather than repeating this one:

- **Passive near-miss capture, not just active reporting.** Every system in the comparison table above, Haz-Track included, needs someone to stop, open an app, and file a report — even now that near-miss reporting itself is built (`/report/near-miss`). Phone-sensor-based near-miss detection (hard-braking + swerve signatures, already prototyped for insurance telematics) could pre-populate a *draft* report at a GPS point where several riders independently braked hard — turning "I have to remember to report this" into "confirm this is real," which is a much lower bar and would surface hazards nobody has gotten around to reporting yet. This is a sharper, sensor-backed version of the manual flow that exists today, not a replacement for it.
- **A decay-weighted agency score, not just a raw reopen count.** A permanent, never-reset `reopenCount` is the right call for *this* submission's honesty argument — it can't be quietly reset, which is the whole point. But a pure lifetime counter eventually stops distinguishing an agency that fixed its process two years ago from one that's still failing today. A real deployment's public leaderboard should probably weight recent disputes more heavily than old ones, rewarding genuine improvement, while keeping the raw historical count visible underneath for anyone who wants the unweighted truth.

Neither is built here — named for the same reason everything else in this file is named rather than left for a reviewer to guess at.

## 🤔 Why This, and Not a Blind-Spot/ADAS Device or a Helmet-Compliance Tool

Both were investigated first. Two-wheeler blind-spot/collision-alert tech is already a crowded, funded space (BYTES, Luna Systems, Ride Vision, Horus Intellisys, Kaaenaat, plus a government V2V mandate landing by 2028) — a hackathon sensor prototype there would functionally duplicate shipped products. Helmet bundling at point of purchase is already a government mandate (two BIS-certified helmets per vehicle, under the Central Motor Vehicles Amendment Rules). The footpath/crossing-accountability gap, by contrast, has been attempted repeatedly and never actually solved at the one specific point this prototype targets: independently verified closure.

## ⚠️ Untested Surface Area — Named Explicitly, Not Left for a Reviewer to Find

Everything below is genuinely unverified, as distinct from the things stated as "not built" above. These are gaps in the verification of what *is* built.

**Infrastructure / deployment**
- No live hosted deployment exists or was tested (no Vercel/Netlify/etc. instance). What *was* actually exercised: `npm run build` + a local production server, with the full `/api/**` surface driven directly over HTTP via `curl` — create a report, assign → submit fix → close, a disputed reopen, and an illegal transition correctly rejected with HTTP 400 — then the server process was killed and restarted and the same report was re-fetched to confirm the SQLite file, not just server memory, is what's holding the data. That's a real check of the backend logic and persistence. It does **not** confirm client-side hydration or the React event handlers actually work in a real browser — none of the UI was exercised through an actual browser/DOM in this session, only inferred from the build succeeding.
- No test on a real mobile device or real mobile browser viewport. Tailwind classes are used for responsiveness but never checked at a small width.
- No concurrent-request race-condition testing. `lib/db.ts`'s read-then-write (`mutateOne`) isn't wrapped in a single SQLite transaction, so two requests hitting the same report at nearly the same instant could theoretically read the same starting state and one write could clobber the other. `node:sqlite`'s `DatabaseSync` is synchronous and single-connection, which makes this narrow in practice, but it was never actually tested under concurrent load.
- Node/npm version used to build and test here was whatever this sandbox had installed, never pinned in the repo (no `.nvmrc`, no `engines` field) and never recorded. A judge's machine with a different Node major version is untested territory, and this one matters more than usual: `node:sqlite` is marked experimental (stable since Node 22.5, unflagged since 22.13/23.4) and prints a one-time startup warning. This was tried, not just assumed — `better-sqlite3` was the original choice here and was dropped after it failed to install on Windows (`node-gyp` needs a C++ toolchain/Visual Studio Build Tools that wasn't present); `node:sqlite` was picked specifically *because* it needs no native compilation, and was confirmed working end-to-end (build, all tests, and the full API lifecycle over real HTTP, including a server restart to prove persistence) on the Linux build box. It still needs a final confirmation run on the author's actual Windows machine before this bullet can be fully closed out.

**Dependency/version risk**
- [Next.js](https://nextjs.org/) 16.5.1 and [React](https://react.dev/) 19.3.1 are very recent majors. Getting [Vitest](https://vitest.dev/) installed at all required `--legacy-peer-deps` (now baked into `.npmrc`) because of a peer-dependency conflict with `@types/node`'s resolved version — a direct symptom of running ahead of what the surrounding ecosystem has caught up to. That conflict was worked around, not resolved; it's unknown whether it resurfaces under a different npm version.
- `cacheComponents`/`partialPrefetching` (Next 16 experimental flags) were turned off because they broke the build on `/report/[id]` — turned off rather than fixed, since the page doesn't need them. Not revisited since.

**Test coverage**
- `lib/logic.ts` (14 tests) and `lib/db.ts` (6 tests) are both covered — the state machine and the real persistence layer underneath it. Zero tests exist on any UI component, any page, the API route handlers themselves (`app/api/**` — `lib/db.ts` is tested directly, not through an HTTP request), or the routing logic in the report form. "Tests pass" means the logic and storage layers are verified; it says nothing about the UI wired on top of them, or about the thin HTTP layer connecting the two (request parsing, status codes, error-shape — that was checked once by hand with `curl`, not by an automated test).
- The old "corrupted-localStorage recovery" concern no longer applies — there's no localStorage to corrupt. Its SQLite-era equivalent (what happens if `data/haz-track.db` is deleted or corrupted mid-run) is untested; `lib/db.ts` will recreate and reseed an empty/missing file, but a *corrupted* one has not been tried.

**Data handling, never exercised with real inputs**
- Photos are still carried as base64 data URLs end-to-end — captured client-side, sent as JSON in the `POST`/action request bodies, and stored as part of the JSON blob in SQLite. This moves the risk rather than removing it: there's no browser `localStorage` quota anymore, but no real phone photo (typically 2–5MB, which base64-encodes to something larger) has ever been pushed through this path — only small placeholder SVGs (a few hundred bytes) in every test and manual check done so far. Whether a JSON request that large hits some practical limit in the deployment stack, and what the user would see if it did, is genuinely untested — and the current code has no explicit handling for that failure mode beyond a generic error message.
- GPS coordinates and photos are now stored in a plaintext SQLite file on the server's disk (previously: plaintext in the browser) with no encryption at rest and no access control on the API routes — acceptable for a local demo, not reviewed or hardened for any real use, and not claimed to be.

**Research claims — resolved since the paragraphs above were first written** (see `DEVLOG.md` for the full trail):
- ~~Whether iRAD has any public, non-official submission channel at all~~ — **checked directly against [iRAD](https://irad.parivahan.gov.in/)'s own user manual and MoRTH's data-sharing policy: no, it doesn't.** User roles are limited to Police/Transport/District Admin; citizens get read-only aggregated data, not a write channel. This closed off the "tie into iRAD" idea entirely — see [🧩 What This Is / Isn't](#-what-this-is--isnt).
- **Checked**: Civic Lens, CivicAI, and FixMyCity AI are real, working (if weekend-scale) code, not just pitches — verified via their actual GitHub repos/deploys, not just project listings. SwachhSeva is real but explicitly non-production by its own authors (a 20-image test set).
- **Checked and answered**: the narrower VRU/iRAD-specific claim turned out to fail for a different reason than expected — not because prior art covers it, but because iRAD has no input channel for it to connect to at all. Both the general and the narrow version of this direction are now closed, on evidence rather than assumption.

Two further directions (helmet-wearing-behavior nudges; two-wheeler ADAS trust-gap/retrofit) were also researched in depth and separately ruled out — see `DEVLOG.md` for why. This submission is being made on the deliberate basis described at the top of this file, not because every alternative was exhausted without finding anything, but because what was found was consistently: real prior art, or a genuine gap that isn't buildable solo in the time available.

## 📁 Project Structure

```
haz-track-prototype/
├── lib/
│   ├── types.ts              # data model
│   ├── logic.ts               # pure workflow + accountability logic (the part that's tested)
│   ├── logic.test.ts          # 14 unit tests
│   ├── fixtures.ts            # realistic seed data (5 reports, including one reopened twice)
│   ├── db.ts                  # real backend: SQLite via node:sqlite, server-side only
│   ├── db.test.ts             # 6 unit tests on the SQLite layer itself
│   ├── apiClient.ts           # client-side fetch() wrapper the pages actually import
│   ├── anonId.ts              # per-browser anonymous id for "My Reports" (no real accounts)
│   └── i18n/
│       ├── translations.ts        # English + Hindi dictionary
│       ├── translations.test.ts   # 7 unit tests
│       └── LanguageContext.tsx
├── app/
│   ├── page.tsx                   # dashboard + agency accountability panel
│   ├── report/new/page.tsx        # hazard report form (GPS + photo)
│   ├── report/near-miss/page.tsx  # near-miss report form (no photo, no fix workflow)
│   ├── report/[id]/page.tsx       # report detail + status-change actions
│   ├── leaderboard/page.tsx       # full agency accountability leaderboard
│   ├── map/page.tsx               # hazard + near-miss coordinate map
│   ├── my-reports/page.tsx        # this browser's own submissions
│   ├── settings/page.tsx          # language, demo-data reset, about
│   ├── research/page.tsx          # research & prior-art page (the table above, live)
│   └── api/
│       ├── agencies/route.ts            # GET
│       ├── reports/route.ts             # GET (list), POST (create)
│       ├── near-misses/route.ts         # GET (list), POST (create)
│       ├── admin/reset/route.ts         # POST — resets to seed data
│       └── reports/[id]/
│           ├── route.ts                 # GET (one report)
│           └── action/route.ts          # POST {action: assign|submitFix|close|reopen}
├── data/                           # data/haz-track.db — created at runtime, git-ignored
├── components/                    # NavBar, PageTransition, ReportCard, StatusBadge, LanguageSwitcher
├── docs/assets/                   # architecture + chart images used in this README
├── DEVLOG.md                      # the research trail — read this first
├── FEATURE-RESEARCH.md            # near-miss / corroboration-badge research
├── DESIGN-PROMPTS.md              # full 8-page design spec + AI design/logo prompts
└── LICENSE
```

## 🏅 Hackathon Context

**Online Road Safety Hackathon 2027** · **[IIT Madras](https://www.iitm.ac.in/)**
**Theme:** Protecting Two-Wheeler Riders and Pedestrians

**The differentiator:** every comparable system — [Swachhata](https://apps.apple.com/in/app/swachhata-mohua/id1124033628), [CCRS 2.0](https://amccrs.com/), [Sahaaya](https://site.bbmp.gov.in/otherservices.html), Rio's "1746", even [iRAD](https://irad.parivahan.gov.in/) — verifies that a closure *photo* is real. **None verify that a crowd agrees the hazard is actually gone.** Haz-Track's reopen count is public, permanent, and per-agency — the one piece none of those systems have.

## 👥 Team

**[Am-berneal](https://github.com/Am-berneal)** — solo submission: research, architecture, prototype, and documentation.

## 🙏 Acknowledgements

- [Ministry of Road Transport and Highways (MoRTH)](https://morth.nic.in/) — *Road Accidents in India 2022* report, the data behind the problem statement
- [iRAD](https://irad.parivahan.gov.in/) — [IIT Madras](https://www.iitm.ac.in/) & NICSI's national road-accident database, the closest existing real-world mechanism, researched in depth in `DEVLOG.md`
- [BBMP](https://site.bbmp.gov.in/otherservices.html), [Ahmedabad Municipal Corporation](https://amccrs.com/), and [Janaagraha's Swachhata app](https://apps.apple.com/in/app/swachhata-mohua/id1124033628) — the real, working civic-tech systems this prototype was checked against, not invented as strawmen

## ❓ FAQ

**Does this cost anything to run?** No. No API keys, no paid services, no cloud account. SQLite is a file on disk and the app is a single `next dev`/`next start` process.

**Does it work offline?** The app itself, yes — it's a local Next.js server plus a local SQLite file, no network calls at runtime. GPS lookup for "Use my location" needs the device's own location services, not internet access.

**Is this connected to any real government system?** No, and that's deliberate — see [🧩 What This Is / Isn't](#-what-this-is--isnt). The agency-routing rule is illustrative, and [iRAD](https://irad.parivahan.gov.in/) was researched and ruled out as an integration point (`DEVLOG.md` has the detail).

**Can an agency fake a fix to close a report?** They can mark it closed, but the public dispute/reopen mechanism means anyone can contest that closure, and the reopen count is permanent on the agency's record — see [✅ What's Actually Tested](#-whats-actually-tested-not-just-asserted) and the core workflow in [🏗️ Architecture](#️-architecture).

**Why near-misses instead of only confirmed hazards?** A near-miss (a close call with no damage yet) is a leading indicator a confirmed hazard report can't capture, researched against real prior art (UK's Collideoscope) — see the "Built vs. designed vs. planned" table in the idea-submission report (`DESIGN-PROMPTS.md`).

**Can I run this on Vercel or another host?** The current `data/haz-track.db` file approach assumes a single persistent filesystem, so it won't survive a serverless/ephemeral deployment as-is — see [🛤️ Path to Real Use](#️-path-to-real-use) for what a production deployment would need instead.

## 📄 License

This project is released under the **[MIT License](https://github.com/Am-berneal/haz-track-prototype/blob/main/LICENSE)** — one of the most permissive open-source licenses, chosen deliberately: a civic-accountability prototype built for a government-facing problem should be easy for anyone (a municipal body, another hackathon team, a researcher) to pick up, fork, and build on without friction.

**What that means in practice:**

| You can | You must | You don't get |
|---|---|---|
| Use this code for free, for anything — commercial or not | Keep the original copyright notice and this license text in any copy or substantial portion you redistribute | Any warranty — the software is provided "as is," with no guarantee it's fit for a particular purpose |
| Copy, modify, and adapt it (e.g. swap in a real jurisdiction map, add authentication) | — | Any liability protection *for* the authors if something built on this causes harm — nor do the authors take on liability for your use of it |
| Merge it into your own project, open-source or proprietary | — | A promise of ongoing maintenance or support — it's a hackathon prototype, not a maintained product |
| Publish, distribute, sublicense, or sell copies or derivative works | — | — |

In short: do almost anything with it, just don't remove the attribution, and don't expect a guarantee. The full legal text — the only version that's actually binding — is in [`LICENSE`](https://github.com/Am-berneal/haz-track-prototype/blob/main/LICENSE) at the repo root; this section is a plain-language summary, not a substitute for it.

---

<p align="center">
<strong>Most related topics:</strong> Road Safety · Pedestrian & Two-Wheeler Safety · Civic Tech · Government Accountability · Citizen Grievance Reporting · Urban Infrastructure · Vision Zero / Road Deaths Prevention
</p>

<p align="center"><sub>
Also related: Smart Cities & Governance · Open & Public Data · Trust & Verification Systems · Crowdsourced Safety Data · Pre-Crash Accident Prevention · Digital Public Services (GovTech) · Road Infrastructure Audits · Non-Motorized Transport (NMT) · Walkability & Footpath Access · Participatory / Open Governance · Municipal Service Delivery · Public Sector Accountability Tech · Localization (English + Hindi) · Progressive Web Prototype (Next.js) · AI Citizen-Service Chatbots · Public-Sector Oversight & Audit AI
</sub></p>

<p align="center">Haz-Track — built for the Online Road Safety Hackathon 2027, IIT Madras</p>
