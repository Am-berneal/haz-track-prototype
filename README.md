![SakhiScore](assets/banner.png)

[![Next.js](https://img.shields.io/badge/Next.js-16.5-black)](https://nextjs.org/) [![React](https://img.shields.io/badge/React-19-61dafb)](https://react.dev/) [![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6)](https://typescriptlang.org/) [![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38bdf8)](https://tailwindcss.com/) [![Status: prototype](https://img.shields.io/badge/status-prototype-orange)]()

# SakhiScore — Community Banking

Fair credit scores for women's Self-Help Groups (SHGs), explained out loud, in your own language.

## 🎯 What is SakhiScore?

SakhiScore is a **citizen-facing** prototype that shows an SHG and its individual members a plain-language credit score — not a black-box number, but a page that says *why* the score is what it is, lets you listen to that explanation instead of reading it, and works for a first-time smartphone user who may not read comfortably in any script.

It is built around one real gap: India has serious, large-scale institutional work on digitizing SHG credit data, but very little of it is built for the member to use directly, in their own language, by voice.

| | |
|---|---|
| 👥 **Group + individual scores** | Two separate circular gauges — a group's shared standing and a member's own, with a plain-English/Hindi "what helped this score" list |
| 🔊 **Listen to every explanation** | A dedicated "hear this explained" flow on the score page, the confirmation page, and anywhere else a number needs a sentence around it |
| 🌐 **5 languages, native scripts** | Hindi, Tamil, Telugu, Bengali, English — picked in Settings, shown in Devanagari/Tamil/Telugu/Bengali script, not transliteration |
| ♿ **Built for first-time smartphone users** | Large touch targets (44–56px), high-contrast warm palette, voice input toggle on free-text fields, no reliance on reading |
| 📈 **12-month score history** | Separate group-view and my-view tabs, line charts computed from real data (not hand-drawn SVGs), with a timeline of what changed and when |
| 💰 **Loan next steps** | An estimated loan range and a plain checklist of what's ready, what's next, and what's still pending |
| ✍️ **Record a repayment/savings entry** | The one page none of the design mockups included — because *displaying* a score is only half the app; something has to capture the data it's computed from |

## 🧭 Where this sits (honest positioning)

This section exists because it's easy for a prototype like this to sound like it invented something nobody has built. It didn't. Here's what's real, and where SakhiScore actually adds something:

| Existing effort | What it actually is | What it doesn't do |
|---|---|---|
| **NABARD e-Shakti** | A real, large-scale government digitization project: SHG transactions, savings and loans recorded digitally, credit scorecards generated for banks | It's bank-facing. The SHG member herself doesn't get a screen that explains her own score back to her |
| **Grameen Credit Score** (Union Budget 2025) | A real, newly announced scheme: Public Sector Banks + the Indian Banks' Association building individual credit scores for SHG members | Announced, not yet a citizen-facing product — no public explainer app exists for it yet |
| **Hello Ujjivan** (Ujjivan Small Finance Bank) | A real, shipped, voice-guided vernacular banking app in 8 Indian languages — the closest real analog to "voice-first banking for regional users" | It's a general banking app (balances, transfers), not a credit-score explainer for SHGs specifically |
| **SHG Sahayak** (hackathon project, Devpost) | A real hackathon entry: a no-code AI accountant that logs SHG transactions from natural-language input in English/Telugu/Hindi/Tamil | Transaction logging only — no score, no gauge, no "why" explanation, no voice **output** |
| **Banking BHASHINI** (policy research) | A real academic/policy framework proposing voice-led, BHASHINI-integrated alternative credit underwriting for rural borrowers | A research framework, not a shipped interface members can open today |

**What that leaves SakhiScore as:** not a new idea in isolation (digitizing SHG data, voice-first vernacular banking, and natural-language transaction logging all already exist, separately, in production or research form) — but a prototype of the piece that's missing in combination: a member-facing screen that shows *and reads aloud* her own group's and her own score, in her own script, next to the entry point that would actually capture the data behind it.

## 📱 Pages

**Member-facing flow** (ported from the original Stitch design exports):
Welcome/onboarding → Home (select your SHG) → Group Details → Score Results → Score History (group/my view) → Listening to Explanation → Ask a Question → Question Submitted → How Your Score Works → Loan Next Steps → Language & Accessibility Settings → Score Still Building (empty state)

**Added to complete the flow** (not in the original design set — see note below):
Login (phone entry) → OTP Verification → **Record a Repayment/Savings Entry** → 404

> The repayment/savings entry page is the one genuine functional gap: every other page *displays* a score that's assumed to already exist. Nothing in the original flow captures the underlying data a treasurer would actually log each cycle. This prototype adds a minimal version of that page so the loop is at least conceptually closed — in a real deployment, this is also exactly where the honest, hard work (reconciling against bank statements, handling disputes, offline-first sync in low-connectivity areas) would need to live.

## 🏗️ Tech

- **Next.js 16** (App Router, Turbopack) + **React 19** + **TypeScript**
- **Tailwind CSS v4**, CSS-native `@theme` tokens — no `tailwind.config.ts`; every color/spacing/type token is ported 1:1 from the design system so none of the original markup needed renaming
- **No backend.** All data lives in `lib/fixtures.ts` as typed, hand-written fixture records that mirror the sample data from the original design exports, so navigating between pages stays internally consistent. This is a prototype, not a production credit engine.
- Score gauges and 12-month trend lines are computed with real SVG arc/line math from the fixture numbers — not hardcoded paths copied out of a design tool
- Google Fonts and Material Symbols are loaded via `<link>` tags in `app/layout.tsx`, not `next/font/google`, to avoid a build-time network dependency
- `window.speechSynthesis` powers the "listen" buttons — no external TTS service, so it works offline and costs nothing, at the expense of voice quality

## 🚀 Quick start

```bash
npm install
npm run dev
# open http://localhost:3000
```

```bash
npm run build   # production build
npm run lint    # eslint
```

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
```

## ⚠️ What this is / isn't

- **Isn't** connected to a real bank, MFI, or NBFC core system — no real money, no real scores
- **Isn't** making a claim to have invented voice-first vernacular banking, SHG digitization, or natural-language transaction logging — each of those exists already, separately, as shown above
- **Is** a working, typechecked, lint-clean prototype of what those pieces look like combined into one member-facing flow
- **Is** honest about its one real gap (data entry) rather than hiding it behind score pages that imply the data appears by itself

## 📄 License

Prototype for demonstration purposes.
