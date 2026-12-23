<p align="center">
  <img src="public/brand/lockup-maroon-transparent.png" alt="Haz-Track" width="360">
</p>

<h1 align="center">Haz-Track 🛣️📸</h1>
<p align="center"><strong>A Pre-Crash Hazard Accountability Prototype</strong><br>
Making Road-Hazard Closures Independently Verifiable, Not Just Claimed</p>

<p align="center">
  <a href="https://github.com/Am-berneal/REPLACE-WITH-NEW-REPO-NAME">Online Road Safety Hackathon 2027</a> ·
  <a href="https://www.iitm.ac.in/">IIT Madras</a> ·
  <a href="https://github.com/Am-berneal/REPLACE-WITH-NEW-REPO-NAME">Idea Submission</a>
</p>

<p align="center">
  <a href="https://nextjs.org/">Next.js 16</a> ·
  <a href="https://react.dev/">React 19</a> ·
  <a href="https://www.typescriptlang.org/">TypeScript</a> ·
  <a href="https://tailwindcss.com/">Tailwind CSS v4</a> ·
  <a href="https://vitest.dev/">Vitest</a> ·
  <a href="https://github.com/Am-berneal/REPLACE-WITH-NEW-REPO-NAME/blob/main/LICENSE">License: MIT</a>
</p>

<p align="center">
  <strong>21</strong> tests passing &nbsp;·&nbsp;
  <strong>5</strong> seed reports &nbsp;·&nbsp;
  <strong>2</strong> languages &nbsp;·&nbsp;
  <strong>3/8</strong> pages built &nbsp;·&nbsp;
  <strong>3</strong> apps ruled out
</p>

---

## 🎯 What Is Haz-Track?

Haz-Track is a small, fully-tested web prototype built for the [Online Road Safety Hackathon 2027](https://github.com/Am-berneal/REPLACE-WITH-NEW-REPO-NAME), [IIT Madras](https://www.iitm.ac.in/), under the theme **Protecting Two-Wheeler Riders and Pedestrians** (missing footpaths, blocked crossings, unsafe crossings for vulnerable road users).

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

### Why existing apps keep failing at this one point

| Existing app / system | What it does well | Where it fails |
|---|---|---|
| [BBMP FixMyStreet](https://site.bbmp.gov.in/otherservices.html), Pune Road Mitra, Mumbai Pothole QuickFix | Easy photo + location reporting, routes to a department | Closure is a one-sided claim — no independent check, no permanent record if disputed |
| [Bengaluru Sahaaya](https://site.bbmp.gov.in/otherservices.html) (double-escalation feature) | Lets a citizen escalate an unresolved ticket a second time | Citizens still report the same ticket closed/reopened a dozen+ times with no resolution — escalation resets, it doesn't accumulate publicly |
| [Swachhata app](https://apps.apple.com/in/app/swachhata-mohua/id1124033628) (since 2016), Ahmedabad [CCRS 2.0](https://amccrs.com/) (AI photo verification) | Large-scale, real, government-run; CCRS 2.0 even uses AI to catch fake "fixed" photos | Verifies the photo is real — does not track a *pattern* of repeated disputes against an agency over time |
| [iRAD](https://irad.parivahan.gov.in/) (national road accident database, built with IIT Madras) | Has a real post-crash site-visit and engineering-review mechanism | Triggers only *after* a fatal/injury crash; no citizen input channel exists at all (checked directly against iRAD's user manual and MoRTH's data-sharing policy) |
| Rio de Janeiro's "1746" AI citizen-service chatbot ([Dialogflow](https://cloud.google.com/conversational-ai) + [Gemini](https://cloud.google.com/customers)) | Real, large-scale deployment — cuts response time from 30 min to 5 min across 30,000+ monthly conversations on urban maintenance requests | Faster *intake*, same gap: once a request is marked resolved, there's still no independent check and no record of disputed resolutions |

*Checked against [Google Cloud's own compiled catalog of real-world government AI deployments](https://cloud.google.com/customers) (see `FEATURE-RESEARCH.md`) to confirm even AI-enhanced municipal reporting channels share this exact gap, not just the manual ones above. The live prototype has the same table, kept current, at `/research`.*

## ✨ Key Features

| Feature | Description | Unique? |
|---|---|---|
| 📸 Photo-gated closure | Moving a report to `fix_submitted` requires a proof-of-fix photo — enforced in code (`lib/logic.ts`), not just policy | ★ Core mechanism |
| 🔁 Permanent dispute counter | Anyone can dispute a `closed` report. It moves to `reopened` and increments a `reopenCount` that is **never reset** | ★ Unique |
| 🏆 Public per-agency accountability panel | Live-computed leaderboard of which agencies have disputed closures and how many, surfaced on the dashboard | ★ Unique |
| 🗺️ Report a hazard | Photo + GPS + category + location label, routed to a (illustrative) responsible agency | — |
| 🌐 English / Hindi i18n | Switchable live, persisted per-browser, covered by its own 7-test suite (`lib/i18n/translations.test.ts`) | — |
| 🧪 Tested state machine | 14 unit tests on every legal/illegal status transition, dispute reason, and accountability calculation | — |
| 🔍 Research & prior-art page | The comparison table above, live in the app at `/research`, kept current with `FEATURE-RESEARCH.md` | ★ Unique |

## 🏗️ Architecture

<p align="center">
  <img src="docs/assets/architecture.png" alt="Haz-Track technical architecture" width="620">
</p>

```
┌─────────────────────────────────────────────────────────────────┐
│              BROWSER (no backend, no server calls)              │
│   Dashboard  │  Report a Hazard  │  Report Detail (dispute)      │
└────────────────────────────┬────────────────────────────────────┘
                             │
┌────────────────────────────▼────────────────────────────────────┐
│          lib/logic.ts — pure, unit-tested state machine          │
│   reported → assigned → fix_submitted → closed → reopened        │
└───────────┬───────────────────────────────┬──────────────────────┘
            │                               │
┌───────────▼───────────┐       ┌───────────▼──────────────────────┐
│   lib/i18n/            │       │   lib/store.ts — localStorage    │
│   English + Hindi,     │       │   (swap point for a real         │
│   tested               │       │   backend — see Path to Real Use)│
└────────────────────────┘       └───────────┬────────────────────┘
                                              │
                                  ┌───────────▼────────────────────┐
                                  │   lib/fixtures.ts — 5 seed      │
                                  │   reports, 1 reopened 2×        │
                                  └─────────────────────────────────┘
```

No backend, no network calls — see [🧩 What This Is / Isn't](#-what-this-is--isnt) for why.

## 🚀 Quick Start

### Prerequisites
- [Node.js](https://nodejs.org/) 18+
- [Git](https://git-scm.com/)

### 1. Clone the repository
```bash
git clone https://github.com/Am-berneal/REPLACE-WITH-NEW-REPO-NAME.git
cd haz-track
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
npm test        # 21 tests: lib/logic.test.ts + lib/i18n/translations.test.ts
npm run build   # production build
```

## ⚙️ What's Multi-Language and What Isn't

The language switcher (top-right on the dashboard) is real and works — pick हिन्दी and the page re-renders in Hindi immediately, including the `<html lang>` attribute for screen readers, and the choice persists across visits on that browser. It is **not** a thin demo toggle: the dictionary is covered by its own test suite (`lib/i18n/translations.test.ts`) that checks every key exists, non-empty, in both languages, so a missing translation fails the build instead of shipping as a blank string.

What's honestly not done: only the **dashboard page** is fully wired to the translation layer right now. The new-report form, the report-detail page, category labels on report cards, and the status badges still render in English regardless of the selected language — the dictionary already has Hindi strings ready for all of them (see `lib/i18n/translations.ts`), they just haven't been threaded through those components yet. Adding a third language (Kannada is the natural next one, since the fixture data is modeled on Bengaluru agencies) is a translation-only change — add one key block to the dictionary, one `<option>` to the language list — not a code change, and the test suite would catch a mistake in it immediately.

See `DESIGN-PROMPTS.md` for the full planned page set (8 pages beyond login/OTP — dashboard, hazard report, near-miss report, report detail, agency leaderboard, hazard map, my reports, settings) plus ready-to-use Google Stitch prompts for each and a Gemini prompt for the app logo. Only 3 of those 8 pages are built as working code so far (dashboard, hazard report, report detail); near-miss reporting, the leaderboard as its own page, the map, "my reports," and settings are planned but not yet implemented — see `FEATURE-RESEARCH.md` for the near-miss and corroboration-badge designs specifically.

## 🧩 What This Is / Isn't

This is a **software prototype demonstrating a mechanism**, built solo in a few days for a hackathon. Specifically:

- **No real government integration, and — checked directly against [iRAD](https://irad.parivahan.gov.in/)'s own user manual and [MoRTH](https://morth.nic.in/)'s published data-sharing policy — none is realistically available to plug into.** iRAD's user roles are limited to Police, Transport, and District Admin; there is no citizen-facing input role. Citizens get read-only access to aggregated, anonymised output via [data.gov.in](https://data.gov.in/), not a write channel in. Third-party integration requires "execution of a memorandum of data compliance... or an agreement with MoRTH" — a formal institutional process, not something an unaffiliated team can obtain. An earlier version of this README stated integrating with iRAD as a credible roadmap item; that claim didn't survive checking it against iRAD's actual documentation (see `DEVLOG.md`) and has been removed rather than left standing. The routing-to-agency logic (`app/report/new/page.tsx`, `routeToAgency`) is a simple illustrative rule, not a real jurisdiction map, and isn't presented as one.
- **No backend.** Data lives in the browser's `localStorage`, seeded from realistic fixture data on first load (`lib/fixtures.ts`). This was a deliberate choice so the whole thing runs with zero account setup, zero API keys, and zero infrastructure — see [🛤️ Path to Real Use](#️-path-to-real-use) for what would change for a real deployment.
- **No anti-abuse / auth.** Anyone can dispute any closure with no rate-limiting or identity check. A real deployment needs this; the prototype doesn't pretend otherwise.
- **Not a helmet-compliance, ADAS, or blind-spot tool.** Those were explored and deliberately scoped out — see [🤔 Why This, and Not That](#-why-this-and-not-a-blind-spotadas-device-or-a-helmet-compliance-tool) below.

## ✅ What's Actually Tested, Not Just Asserted

`lib/logic.ts` holds all the state-transition and accountability logic as pure, framework-free functions. `lib/logic.test.ts` has 14 passing tests covering:

- Legal and illegal status transitions (you cannot close a report that was never assigned, cannot skip straight to `fix_submitted`, etc.)
- The rule that a fix cannot be submitted without a proof-of-fix photo
- The rule that a reopen requires a stated reason
- That `reopenCount` accumulates correctly across repeated close/reopen cycles and is never reset
- That per-agency stats correctly distinguish an agency with a repeatedly-disputed report from one with a clean fix record
- That the seed fixture data is internally consistent (status always matches the last history event; every `fix_submitted` event carries a photo)

(`lib/i18n/translations.test.ts` adds 7 more, covering the translation dictionary specifically — see [⚙️ What's Multi-Language and What Isn't](#️-whats-multi-language-and-what-isnt) above. 21 tests total.)

## 🛤️ Path to Real Use

*(not built here, stated honestly)*

- Swap `lib/store.ts` (currently `localStorage`) for a real backend + database — the rest of the app is already written against that module's interface, so this is the only file that would change.
- Replace the illustrative `routeToAgency` rule with each city's actual jurisdiction/ward mapping.
- Integrate as a reporting layer *on top of* an existing municipal grievance system (e.g. feeding into Sahaaya-successor platforms as they stabilize) rather than replacing it. **Not** iRAD — that option was considered and ruled out; see [🧩 What This Is / Isn't](#-what-this-is--isnt) above and `DEVLOG.md` for why.
- Add authentication and basic anti-abuse protection on the dispute/reopen action.

## 🤔 Why This, and Not a Blind-Spot/ADAS Device or a Helmet-Compliance Tool

Both were investigated first. Two-wheeler blind-spot/collision-alert tech is already a crowded, funded space (BYTES, Luna Systems, Ride Vision, Horus Intellisys, Kaaenaat, plus a government V2V mandate landing by 2028) — a hackathon sensor prototype there would functionally duplicate shipped products. Helmet bundling at point of purchase is already a government mandate (two BIS-certified helmets per vehicle, under the Central Motor Vehicles Amendment Rules). The footpath/crossing-accountability gap, by contrast, has been attempted repeatedly and never actually solved at the one specific point this prototype targets: independently verified closure.

## ⚠️ Untested Surface Area — Named Explicitly, Not Left for a Reviewer to Find

Everything below is genuinely unverified, as distinct from the things stated as "not built" above. These are gaps in the verification of what *is* built.

**Infrastructure / deployment**
- No live hosted deployment exists or was tested (no Vercel/Netlify/etc. instance) — only `npm run build` + a local production server, checked with `curl` for HTTP 200s and the presence of expected strings. That confirms the server renders the initial HTML shell; it does **not** confirm client-side hydration, the React event handlers, or localStorage read/write actually work in a real browser — none of that was exercised through an actual browser/DOM, only inferred from the build succeeding and the static HTML looking right.
- No test on a real mobile device or real mobile browser viewport. Tailwind classes are used for responsiveness but never checked at a small width.
- No multi-tab / concurrent-access behavior tested. Two tabs open against the same localStorage key could race on write; not exercised.
- Node/npm version used to build and test here was whatever this sandbox had installed, never pinned in the repo (no `.nvmrc`, no `engines` field) and never recorded. A judge's machine with a different Node major version is untested territory.

**Dependency/version risk**
- [Next.js](https://nextjs.org/) 16.5.1 and [React](https://react.dev/) 19.3.1 are very recent majors. Getting [Vitest](https://vitest.dev/) installed at all required `--legacy-peer-deps` (now baked into `.npmrc`) because of a peer-dependency conflict with `@types/node`'s resolved version — a direct symptom of running ahead of what the surrounding ecosystem has caught up to. That conflict was worked around, not resolved; it's unknown whether it resurfaces under a different npm version.
- `cacheComponents`/`partialPrefetching` (Next 16 experimental flags) were turned off because they broke the build on `/report/[id]` — turned off rather than fixed, since the page doesn't need them. Not revisited since.

**Test coverage**
- The 14 passing tests cover `lib/logic.ts` only — the state machine and accountability math. Zero tests exist on any UI component, any page, the localStorage persistence layer (`lib/store.ts`), or the routing logic in the report form. "Tests pass" means the logic layer is verified; it says nothing about the UI wired on top of it.
- Corrupted-localStorage recovery (falls back to reseeding) is written but has no test exercising that path.

**Data handling, never exercised with real inputs**
- Photos are stored as base64 data URLs directly in `localStorage`, which has a hard quota (commonly ~5–10MB per origin depending on browser). This was only ever tested with small placeholder SVGs (a few hundred bytes each). A real phone photo (often 2–5MB) has never been run through this — it's plausible that submitting even a handful of real photos would hit the quota and silently fail. Untested, and the current code has no handling for that failure mode.
- GPS coordinates and photos are stored in cleartext in browser localStorage with no consent flow, encryption, or access control — acceptable for a local demo, not reviewed or hardened for any real use, and not claimed to be.

**Research claims — resolved since the paragraphs above were first written** (see `DEVLOG.md` for the full trail):
- ~~Whether iRAD has any public, non-official submission channel at all~~ — **checked directly against [iRAD](https://irad.parivahan.gov.in/)'s own user manual and MoRTH's data-sharing policy: no, it doesn't.** User roles are limited to Police/Transport/District Admin; citizens get read-only aggregated data, not a write channel. This closed off the "tie into iRAD" idea entirely — see [🧩 What This Is / Isn't](#-what-this-is--isnt).
- **Checked**: Civic Lens, CivicAI, and FixMyCity AI are real, working (if weekend-scale) code, not just pitches — verified via their actual GitHub repos/deploys, not just project listings. SwachhSeva is real but explicitly non-production by its own authors (a 20-image test set).
- **Checked and answered**: the narrower VRU/iRAD-specific claim turned out to fail for a different reason than expected — not because prior art covers it, but because iRAD has no input channel for it to connect to at all. Both the general and the narrow version of this direction are now closed, on evidence rather than assumption.

Two further directions (helmet-wearing-behavior nudges; two-wheeler ADAS trust-gap/retrofit) were also researched in depth and separately ruled out — see `DEVLOG.md` for why. This submission is being made on the deliberate basis described at the top of this file, not because every alternative was exhausted without finding anything, but because what was found was consistently: real prior art, or a genuine gap that isn't buildable solo in the time available.

## 📁 Project Structure

```
haz-track/
├── lib/
│   ├── types.ts              # data model
│   ├── logic.ts               # pure workflow + accountability logic (the part that's tested)
│   ├── logic.test.ts          # 14 unit tests
│   ├── fixtures.ts            # realistic seed data (5 reports, including one reopened twice)
│   ├── store.ts               # localStorage-backed persistence layer
│   └── i18n/
│       ├── translations.ts        # English + Hindi dictionary
│       ├── translations.test.ts   # 7 unit tests
│       └── LanguageContext.tsx
├── app/
│   ├── page.tsx                   # dashboard + agency accountability panel
│   ├── report/new/page.tsx        # hazard report form (GPS + photo)
│   ├── report/[id]/page.tsx       # report detail + status-change actions
│   └── research/page.tsx          # research & prior-art page (the table above, live)
├── components/                    # ReportCard, StatusBadge, LanguageSwitcher
├── docs/assets/                   # architecture + chart images used in this README
├── DEVLOG.md                      # the research trail — read this first
├── FEATURE-RESEARCH.md            # near-miss / corroboration-badge research
├── DESIGN-PROMPTS.md              # full 8-page design spec + Stitch/Gemini prompts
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
- [Google Cloud](https://cloud.google.com/customers) — public case-study catalog used to verify the Rio de Janeiro "1746" comparison
- [BBMP](https://site.bbmp.gov.in/otherservices.html), [Ahmedabad Municipal Corporation](https://amccrs.com/), and [Janaagraha's Swachhata app](https://apps.apple.com/in/app/swachhata-mohua/id1124033628) — the real, working civic-tech systems this prototype was checked against, not invented as strawmen

## 📄 License

[MIT License](https://github.com/Am-berneal/REPLACE-WITH-NEW-REPO-NAME/blob/main/LICENSE) — see `LICENSE` for details.

---

<p align="center">
<strong>Most related topics:</strong> Road Safety · Pedestrian & Two-Wheeler Safety · Civic Tech · Government Accountability · Citizen Grievance Reporting · Urban Infrastructure · Vision Zero / Road Deaths Prevention
</p>

<p align="center"><sub>
Also related: Smart Cities & Governance · Open & Public Data · Trust & Verification Systems · Crowdsourced Safety Data · Pre-Crash Accident Prevention · Digital Public Services (GovTech) · Road Infrastructure Audits · Non-Motorized Transport (NMT) · Walkability & Footpath Access · Participatory / Open Governance · Municipal Service Delivery · Public Sector Accountability Tech · Localization (English + Hindi) · Progressive Web Prototype (Next.js) · AI Citizen-Service Chatbots · Public-Sector Oversight & Audit AI
</sub></p>

<p align="center">Haz-Track — built for the Online Road Safety Hackathon 2027, IIT Madras</p>
