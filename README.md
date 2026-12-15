![SakhiScore](assets/banner.png)

[![Next.js](https://img.shields.io/badge/Next.js-16.5-black)](https://nextjs.org/) [![React](https://img.shields.io/badge/React-19-61dafb)](https://react.dev/) [![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6)](https://www.typescriptlang.org/) [![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38bdf8)](https://tailwindcss.com/) [![Status: prototype](https://img.shields.io/badge/status-prototype-orange)](#️-what-this-is--isnt)

# SakhiScore — Community Banking

Fair credit scores for women's Self-Help Groups (SHGs), explained out loud, in your own language.

## 📑 Contents

- [What is SakhiScore?](#-what-is-sakhiscore)
- [Where this sits (honest positioning)](#-where-this-sits-honest-positioning)
- [Screenshots](#-screenshots)
- [Pages](#-pages)
- [Routing map](#-routing-map)
- [Technical architecture](#-technical-architecture)
- [Design system & theming](#-design-system--theming)
- [Data model](#-data-model)
- [Accessibility](#-accessibility)
- [Tech stack](#️-tech-stack)
- [Local development](#-local-development)
- [Project structure](#-project-structure)
- [Known limitations & roadmap](#-known-limitations--roadmap)
- [What this is / isn't](#️-what-this-is--isnt)
- [License](#-license)

## 🎯 What is SakhiScore?

SakhiScore is a **citizen-facing** prototype that shows an SHG and its individual members a plain-language credit score — not a black-box number, but a page that says *why* the score is what it is, lets you listen to that explanation instead of reading it, and works for a first-time smartphone user who may not read comfortably in any script.

It is built around one real gap: India has serious, large-scale institutional work on digitizing SHG credit data, but very little of it is built for the member to use directly, in their own language, by voice.

| | |
|---|---|
| 👥 **Group + individual scores** | Two separate circular gauges — a group's shared standing and a member's own, with a plain-English/Hindi "what helped this score" list |
| 🔊 **Listen to every explanation** | A dedicated "hear this explained" flow on the score page, the confirmation page, and anywhere else a number needs a sentence around it, powered by the [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API) |
| 🌐 **5 languages, native scripts** | Hindi, Tamil, Telugu, Bengali, English — picked in Settings, shown in Devanagari/Tamil/Telugu/Bengali script, not transliteration |
| ♿ **Built for first-time smartphone users** | Large touch targets (44–56px), high-contrast warm palette, voice input toggle on free-text fields, no reliance on reading |
| 📈 **12-month score history** | Separate group-view and my-view tabs, line charts computed from real data (not hand-drawn SVGs), with a timeline of what changed and when |
| 💰 **Loan next steps** | An estimated loan range and a plain checklist of what's ready, what's next, and what's still pending |
| ✍️ **Record a repayment/savings entry** | The one page none of the design mockups included — because *displaying* a score is only half the app; something has to capture the data it's computed from |

## 🧭 Where this sits (honest positioning)

This section exists because it's easy for a prototype like this to sound like it invented something nobody has built. It didn't. Here's what's real, and where SakhiScore actually adds something:

| Existing effort | What it actually is | What it doesn't do |
|---|---|---|
| **[NABARD e-Shakti](https://www.eshakti.nabard.org/)** | A real, large-scale government digitization project: SHG transactions, savings and loans recorded digitally, credit scorecards generated for banks | It's bank-facing. The SHG member herself doesn't get a screen that explains her own score back to her |
| **[Grameen Credit Score](https://www.livemint.com/money/personal-finance/budget-2025-what-are-the-benefits-of-grameen-credit-score-for-self-help-groups-11738654962367.html)** (Union Budget 2025) | A real, newly announced scheme: Public Sector Banks + the Indian Banks' Association building individual credit scores for SHG members | Announced, not yet a citizen-facing product — no public explainer app exists for it yet |
| **[Hello Ujjivan](https://solve.mit.edu/solutions/70860)** (Ujjivan Small Finance Bank) | A real, shipped, voice-guided vernacular banking app in 8 Indian languages — the closest real analog to "voice-first banking for regional users" | It's a general banking app (balances, transfers), not a credit-score explainer for SHGs specifically |
| **[SHG Sahayak](https://devpost.com/software/shg-sahayak-the-ai-accountant-for-self-help-groups)** (hackathon project) | A real hackathon entry: a no-code AI accountant that logs SHG transactions from natural-language input in English/Telugu/Hindi/Tamil | Transaction logging only — no score, no gauge, no "why" explanation, no voice **output** |
| **Banking BHASHINI** (policy research) | A real academic/policy framework proposing voice-led, [BHASHINI](https://bhashini.gov.in/)-integrated alternative credit underwriting for rural borrowers | A research framework, not a shipped interface members can open today |

**What that leaves SakhiScore as:** not a new idea in isolation (digitizing SHG data, voice-first vernacular banking, and natural-language transaction logging all already exist, separately, in production or research form) — but a prototype of the piece that's missing in combination: a member-facing screen that shows *and reads aloud* her own group's and her own score, in her own script, next to the entry point that would actually capture the data behind it.

## 🖼 Screenshots

![SakhiScore screenshots](assets/screenshots.png)

> Rendered in a sandboxed environment without live internet access to Google Fonts, so icon glyphs fall back to text labels (e.g. "ch", "ar") in these particular images — the [Material Symbols](https://fonts.google.com/icons) font and [Google Fonts](https://fonts.google.com/) typefaces load normally on any machine with regular internet access.

## 📱 Pages

**Member-facing flow** (ported from the original [Stitch](https://stitch.withgoogle.com/) design exports):
Welcome/onboarding → Home (select your SHG) → Group Details → Score Results → Score History (group/my view) → Listening to Explanation → Ask a Question → Question Submitted → How Your Score Works → Loan Next Steps → Language & Accessibility Settings → Score Still Building (empty state)

**Added to complete the flow** (not in the original design set — see note below):
Login (phone entry) → OTP Verification → **Record a Repayment/Savings Entry** → 404

> The repayment/savings entry page ([`app/groups/[groupId]/record/`](app/groups/%5BgroupId%5D/record/)) is the one genuine functional gap: every other page *displays* a score that's assumed to already exist. Nothing in the original flow captures the underlying data a treasurer would actually log each cycle. This prototype adds a minimal version of that page so the loop is at least conceptually closed — in a real deployment, this is also exactly where the honest, hard work (reconciling against bank statements, handling disputes, offline-first sync in low-connectivity areas) would need to live.

## 🗺 Routing map

| Route | File | Purpose |
|---|---|---|
| `/` | [`app/page.tsx`](app/page.tsx) | Welcome / onboarding carousel |
| `/home` | [`app/home/page.tsx`](app/home/page.tsx) | Select your SHG, live search |
| `/login` | [`app/login/page.tsx`](app/login/page.tsx) | Phone number entry *(added)* |
| `/login/verify` | [`app/login/verify/`](app/login/verify/) | OTP verification *(added)* |
| `/settings` | [`app/settings/page.tsx`](app/settings/page.tsx) | Language & accessibility (global, not group-scoped) |
| `/groups/[groupId]` | [`app/groups/[groupId]/page.tsx`](app/groups/%5BgroupId%5D/page.tsx) | Group details, members list |
| `/groups/[groupId]/record` | [`app/groups/[groupId]/record/`](app/groups/%5BgroupId%5D/record/) | Record a repayment/savings entry *(added)* |
| `/groups/[groupId]/score` | [`app/groups/[groupId]/score/`](app/groups/%5BgroupId%5D/score/) | Score results — redirects to `/score/building` if the group's status is still building |
| `/groups/[groupId]/score/building` | [`.../score/building/`](app/groups/%5BgroupId%5D/score/building/) | Empty state for groups without enough repayment cycles yet |
| `/groups/[groupId]/score/history` | [`.../score/history/`](app/groups/%5BgroupId%5D/score/history/) | 12-month trend chart + timeline, group/my tabs |
| `/groups/[groupId]/score/listen` | [`.../score/listen/`](app/groups/%5BgroupId%5D/score/listen/) | Audio explanation playback with captions |
| `/groups/[groupId]/ask` | [`.../ask/`](app/groups/%5BgroupId%5D/ask/) | Ask a question — quick pills, free text, voice input |
| `/groups/[groupId]/ask/submitted` | [`.../ask/submitted/`](app/groups/%5BgroupId%5D/ask/submitted/) | Confirmation + status tracker |
| `/groups/[groupId]/how-it-works` | [`how-it-works/page.tsx`](app/groups/%5BgroupId%5D/how-it-works/page.tsx) | 4-card reassurance grid |
| `/groups/[groupId]/loan` | [`loan/page.tsx`](app/groups/%5BgroupId%5D/loan/page.tsx) | Estimated loan range + checklist |
| `*` (unmatched) | [`app/not-found.tsx`](app/not-found.tsx) | 404 *(added)* |

## 🏗 Technical architecture

Every group-scoped route follows the same **server/client split**: a `page.tsx` server component awaits the (Promise-based, [Next.js 16](https://nextjs.org/blog/next-16)) route `params`, looks the group up in the fixtures, calls [`notFound()`](https://nextjs.org/docs/app/api-reference/functions/not-found) if it doesn't exist, and hands the typed data down to a co-located `*Client.tsx` component that owns all `useState`/interactivity. This keeps data-lookup and 404-handling on the server while every button, tab, and form stays a normal React client component.

```mermaid
flowchart TD
    subgraph Browser
        UI[React Client Components<br/>useState, tabs, forms, speechSynthesis]
    end

    subgraph "Next.js App Router (Server)"
        Page["page.tsx<br/>awaits params, looks up group, notFound()"]
    end

    subgraph "Data layer (no backend)"
        Types["lib/types.ts<br/>Group · Member · TimelineEvent · ScoreHistoryPoint"]
        Fixtures["lib/fixtures.ts<br/>hand-written fixture records"]
    end

    subgraph "Shared UI"
        Components["components/ui.tsx<br/>Badge · Button · Card · CircularGauge"]
    end

    subgraph "Design tokens"
        Theme["app/globals.css<br/>Tailwind v4 @theme block"]
    end

    Page -->|getGroup(id)| Fixtures
    Fixtures -->|typed by| Types
    Page -->|props| UI
    UI --> Components
    Components --> Theme
    UI --> Theme
```

A few deliberate choices worth calling out:

- **No API routes, no database.** [`lib/fixtures.ts`](lib/fixtures.ts) is the entire backend. `getGroup(id)` is a plain array lookup. This is a prototype of the *interface*, not a claim to have built a scoring engine.
- **Gauges and charts are computed, not drawn.** [`CircularGauge`](components/ui.tsx) in `components/ui.tsx` derives `stroke-dasharray`/`stroke-dashoffset` from `2 * Math.PI * r`, and the score-history line chart maps each fixture point to real SVG coordinates — neither was copied as a static path from the original design export.
- **Fonts and icons load via `<link>` tags**, not [`next/font/google`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts), specifically to avoid a build-time network dependency inside sandboxed CI/build environments.
- **[`next.config.ts`](next.config.ts) has Next 16's `cacheComponents` flag off.** It's on by default in a fresh `create-next-app` scaffold and requires every dynamic `params`/`searchParams` read to be wrapped in `<Suspense>`; for a small fixture-driven prototype like this, the extra ceremony wasn't worth it, so it's turned off deliberately rather than worked around page-by-page.

## 🎨 Design system & theming

All design tokens live in one [`@theme`](https://tailwindcss.com/docs/theme) block in [`app/globals.css`](app/globals.css) — [Tailwind CSS v4](https://tailwindcss.com/blog/tailwindcss-v4) uses CSS-native configuration instead of `tailwind.config.ts`, so there is no separate config file to keep in sync.

| Token group | Examples | Source |
|---|---|---|
| Color | `--color-light-primary`, `--color-light-success-container`, `--color-light-surface-container-high` | Ported 1:1 from the design system doc, including its `light-` prefix |
| Radius | `--radius-sm` … `--radius-full` | |
| Spacing | `--spacing-gutter-xs` … `--spacing-gutter-xl`, `--spacing-page-margin` | |
| Typography | `--font-display`, `--font-headline`, `--font-body`; `--text-headline-lg` + bundled `--text-headline-lg--line-height` | Mapped to [Capriola](https://fonts.google.com/specimen/Capriola) (display/headline) and [Andika](https://fonts.google.com/specimen/Andika) (body/label) |
| Motion | `--duration-state-change`, `--ease-surface-enter` | |

The `light-` prefix was deliberately **not** renamed when porting from the original [Stitch](https://stitch.withgoogle.com/) HTML exports — every `bg-light-primary`, `text-light-on-surface-variant`, etc. class name in the ported React components works unchanged against this theme, which was the whole point of keeping it.

## 🗃 Data model

Everything the app displays comes from two files:

- [`lib/types.ts`](lib/types.ts) — `Group`, `Member`, `TimelineEvent`, `ScoreHistoryPoint`, `QuickQuestion`
- [`lib/fixtures.ts`](lib/fixtures.ts) — `GROUPS: Group[]`, plus `getGroup(id)` and `QUICK_QUESTIONS`

| `Group` field | Type | Notes |
|---|---|---|
| `status` | `"scored" \| "building"` | Drives the redirect to the empty state on `/score` |
| `groupScore` / `individualScore` | `number` (0–100) | Feeds `CircularGauge` directly |
| `groupScoreHistory` / `myScoreHistory` | `ScoreHistoryPoint[]` | 12 monthly points, mapped to real SVG coordinates |
| `groupTimeline` / `myTimeline` | `TimelineEvent[]` | Rendered as the vertical event list on the history page |
| `members` | `Member[]` (optional) | Only populated for groups with a detailed Group Details page |
| `cyclesCompleted` / `cyclesNeeded` | `number` | Drives the progress bar on the "still building" empty state |

Five groups are seeded, mirroring the sample data embedded in the original design exports so that navigating between pages stays internally consistent — **Lakshmi Mahila Mandal** and **Savitri Bai SHG** are the two with full detail (scored and building, respectively); the other three are lighter-detail entries for the Home page list.

## ♿ Accessibility

- Minimum 44–56px touch targets on every interactive control
- `role="radiogroup"` / `role="tablist"` / `role="switch"` / `role="progressbar"` used throughout instead of bare `<div>`s with click handlers
- Every icon-only or ambiguous control has an explicit `aria-label`
- Live regions (`aria-live="polite"`) on caption text and voice-input status
- High-contrast warm palette, large body text (16–18px minimum), no reliance on color alone (icons + labels paired on every status badge)
- [`window.speechSynthesis`](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesis) read-aloud on the score, listening, and confirmation pages — works offline, no external TTS dependency
- No literal human faces in any illustration — abstract, non-realistic SVG figures throughout

## 🛠️ Tech stack

- [Next.js 16](https://nextjs.org/) ([App Router](https://nextjs.org/docs/app), [Turbopack](https://nextjs.org/docs/app/api-reference/turbopack))
- [React 19](https://react.dev/)
- [TypeScript 5](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [ESLint](https://eslint.org/) via `eslint-config-next`
- [Material Symbols](https://fonts.google.com/icons) + [Google Fonts](https://fonts.google.com/) (Andika, Capriola, Source Code Pro)

## 🚀 Local development

```bash
npm install
npm run dev
# open http://localhost:3000
```

| Script | What it does |
|---|---|
| `npm run dev` | Starts the Turbopack dev server |
| `npm run build` | Production build — also runs the TypeScript compiler |
| `npm run start` | Serves the production build |
| `npm run lint` | Runs [ESLint](https://eslint.org/) |

No environment variables, no database, no API keys are required — the app is fully self-contained.

## 📁 Project structure

```
app/
├── page.tsx                          # Welcome / onboarding carousel
├── home/page.tsx                     # Select your SHG
├── login/                            # Phone entry + OTP (added)
├── settings/page.tsx                 # Language & accessibility
└── groups/[groupId]/
    ├── page.tsx                      # Group details
    ├── record/                       # Repayment/savings entry (added)
    ├── score/
    │   ├── page.tsx                  # Score results
    │   ├── building/page.tsx         # Empty state — score still building
    │   ├── history/                  # 12-month trend + timeline
    │   └── listen/                   # Audio explanation playback
    ├── ask/                          # Ask a question (+ submitted confirmation)
    ├── how-it-works/page.tsx
    └── loan/page.tsx                 # Estimated loan range + checklist
components/ui.tsx                     # Shared Badge/Button/Card/Gauge components
lib/
├── types.ts                          # Group/Member/TimelineEvent types
└── fixtures.ts                       # All mock data, one place
assets/                               # Banner + screenshots used in this README
```

## 🧩 Known limitations & roadmap

- **No real backend.** Everything resets on reload; there's no persistence layer behind [`lib/fixtures.ts`](lib/fixtures.ts).
- **No offline support**, despite that being one of the most important real-world constraints for rural connectivity — a real deployment would need offline-first sync, not just a fixture file.
- **Voice quality depends on the device's installed [`speechSynthesis`](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesis) voices** — there's no bundled or hosted TTS fallback, so voice quality varies a lot by OS/browser.
- **The language picker on the Score Results page is currently cosmetic** (matches the original design export's behavior) — switching it doesn't yet re-render the page's own text, only the `aria-pressed` state.
- **No automated tests yet** — unlike this author's other prototype ([Haz-Track](https://github.com/Am-berneal/haz-track)), which has a Vitest suite; adding one here is the natural next step.
- **Record-a-repayment is deliberately minimal** — a real version needs reconciliation against actual bank/MFI records, dispute handling, and an audit trail, not just a form that shows a confirmation screen.

## ⚠️ What this is / isn't

- **Isn't** connected to a real bank, MFI, or NBFC core system — no real money, no real scores
- **Isn't** making a claim to have invented voice-first vernacular banking, SHG digitization, or natural-language transaction logging — each of those exists already, separately, as shown above
- **Is** a working, typechecked, lint-clean prototype of what those pieces look like combined into one member-facing flow
- **Is** honest about its one real gap (data entry) rather than hiding it behind score pages that imply the data appears by itself

## 📄 License

Prototype for demonstration purposes.
