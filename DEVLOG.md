<p align="center">
  <img src="public/brand/lockup-maroon-transparent.png" alt="Haz-Track" width="300">
</p>

# Dev log

Kept so evaluators can see the reasoning, not just the final artifact — including the
parts that didn't survive.

## Dec 23 (even later) — `better-sqlite3` → `node:sqlite`, after it actually failed on Windows

The SQLite backend below was first built on `better-sqlite3`, a native (C++) addon. It
installed cleanly on the Linux build machine, so the earlier entry in this log said so and
moved on. Running `npm install` on the author's real Windows machine was the first actual
test of that claim, and it failed: `better-sqlite3`'s postinstall tried to compile its native
binary with `node-gyp`, which needs a C++ toolchain (Visual Studio Build Tools) that wasn't
installed, and errored out of the box. `npm test` then also failed for a second, unrelated
reason surfaced in the same run: `lib/fixtures.ts` on that machine still had unresolved git
conflict markers (`<<<<<<< HEAD` / `=======` / `>>>>>>>`) left over from the repo mixup
documented earlier in this file — a file nobody had actually re-checked after the "clean"
repo was pushed. Fixed by overwriting it with the known-good copy.

For the real fix, swapped `better-sqlite3` for Node's own built-in `node:sqlite` module
(stable since Node 22.5, unflagged since 22.13/23.4) instead of chasing the native-build
problem (installing Visual Studio Build Tools, pinning a Node version with known-good
prebuilds, etc.). `node:sqlite` ships inside Node itself — nothing to compile, on any
platform — which is a better fit for "lightweight, runs anywhere" than a native addon ever
was, even once the addon is made to work. The `lib/db.ts` interface didn't change (same
`HazTrackDB` shape, same callers in `app/api/**`), only the SQLite driver underneath it. All
27 tests still pass; the full build → `curl` lifecycle → kill-and-restart persistence check
was re-run and still passes, now without `better-sqlite3` in `package.json` at all.

**Still open:** this was all re-verified on the Linux build machine, not yet re-confirmed by
actually re-running `npm install && npm test` on the Windows machine that surfaced the
original failure. That's the one honest gap left on this specific change.

## Dec 23 (later) — Replaced localStorage with a real SQLite backend

The prototype was deliberately localStorage-only through every earlier pass in this log —
stated and defended as a scoping choice (zero account setup, zero API keys, zero
infrastructure for a few-day hackathon build). Decided to build the real thing instead of
continuing to argue for the demo-only version, while keeping the same "zero infra to run"
property as much as possible:

| What changed | Why |
|---|---|
| New `lib/db.ts`: a SQLite file database, one JSON-blob row per report, seeded from `lib/fixtures.ts` on first run | A relational schema buys nothing here — the data model is one small nested object per report, not several related tables — so a JSON blob keyed by id is the simplest thing that is still a real, queryable, persistent store |
| New `app/api/**` — Next.js Route Handlers exposing the same operations (`GET`/`POST /api/reports`, `GET /api/reports/:id`, `POST /api/reports/:id/action`) | Keeps the server-side logic reachable only through HTTP, the normal shape for a real backend, rather than importing a database module straight into client components |
| `lib/store.ts` replaced by `lib/apiClient.ts` — same exported function names, now `async` and backed by `fetch()` instead of `window.localStorage` | Preserves the "one module is the swap point" shape the README already described, just updated to point at the real thing instead of the planned one |
| `app/page.tsx`, `app/report/new/page.tsx`, `app/report/[id]/page.tsx` updated to `await` the now-async calls, with loading/submitting states added where there weren't any | Direct consequence of the store becoming asynchronous |
| `lib/db.test.ts` — 6 new tests on the SQLite layer directly (seeding, the full lifecycle actually persisting across a fresh read, illegal transitions, missing ids, `resetToSeed`) | The old concern ("tests don't cover the persistence layer") was a real, named gap in this file before — closing it rather than leaving it listed as a known gap indefinitely |
| Verified end-to-end over real HTTP, not just unit tests: `npm run build` + `npm run start`, then `curl` through create → assign → submit-fix → close → disputed-reopen and one illegal transition (correctly rejected, HTTP 400), then killed and restarted the server process and re-fetched the same report to confirm the SQLite file — not server memory — is what persisted it | Running tests on `lib/db.ts` in isolation doesn't prove the API routes glue it together correctly, or that data survives a process restart — this was deliberately checked by hand too, not just by unit test |
| `README.md`, architecture diagram, and this file brought up to date; the old "no backend, by design" framing replaced with what's actually true now, including what a SQLite file still doesn't give you (replication, multiple app instances, auth, a transaction wrapping each read-modify-write) | Shipping a backend while leaving the docs saying "no backend" would be a worse state than before — the whole submission's pitch rests on not overclaiming |

All 27 tests pass (14 + 7 + the 6 new ones). Known, named gap left open deliberately:
nothing calls `app/api/**` from an automated test — only `lib/db.ts` is unit-tested directly,
and the HTTP layer on top of it was checked once, by hand, with `curl`.

## Dec 23 — Restyle, logo fix, and making the research visible in the demo itself

Four passes, in order:

| What changed | Why |
|---|---|
| Restyled the whole prototype in an IIT Madras-inspired maroon/gold palette (`app/globals.css`, every page and component) | The default neutral theme looked generic; this gives the app a distinct, intentional identity instead of looking like unstyled Tailwind |
| Recolored the logo (`public/brand/*-maroon-transparent.png`) to match, fixing a first-pass recolor that had visibly jagged edges — rebuilt with a smooth per-pixel alpha blend instead of a hard color mask | A recolor that looks worse than the original art isn't worth shipping |
| Added a **Research & prior art** page (`app/research/page.tsx`), linked from the dashboard footer | The research depth in this file and `FEATURE-RESEARCH.md` was previously only visible in the submission PDF — a judge exploring the live demo saw none of it |
| Added a new row to the "why existing apps keep failing" comparison table: **Rio de Janeiro's "1746" AI citizen chatbot** (real, 30,000+ monthly conversations), found by re-checking Google Cloud's own catalog of real-world government AI deployments | Confirms the accountability gap this prototype targets isn't just true of manual civic apps — even AI-enhanced municipal reporting channels share it |

All 21 tests still pass after the restyle (logic was untouched — this was styling/content only).
See `README.md`'s comparison table and topics list, and the live `/research` page, for the
current state of this research.

## Dec 14 — Core mechanism was already solved, and already defeated. Pivoting.

Built a working prototype of a pre-crash hazard reporting tool whose pitch rested on one
claimed differentiator: closures require a photo, and disputed closures are tracked
permanently and visibly per agency (see `lib/logic.ts`, 14 passing tests covering exactly
this). Before polishing it further, I searched for prior art on that specific mechanism
instead of assuming it was novel because I hadn't seen it before.

It isn't novel, and the search made that clear quickly:

- The **Swachhata App** (Ministry of Housing and Urban Affairs, live across 4,041 Indian
  towns since August 2016) already requires the resolving official to take a proof-of-fix
  photo, sends it back to the citizen, and lets the citizen reopen with a fresh photo if
  the issue isn't actually fixed. That is, feature for feature, the mechanism this
  prototype's pitch was built around.
- **Ahmedabad's AMC (CCRS 2.0)** is currently deploying AI verification of before/after
  photos specifically to stop officials closing complaints without fixing them — a more
  advanced version of the same idea, already in rollout, not hypothetical.
- **CPGRAMS** already publishes a department-level public accountability ranking (GRAI
  score/rank), which is a more institutionally-weighted version of the per-agency
  "reopen leaderboard" this prototype's dashboard shows.

Worse than just "not novel": deployed evidence shows the mechanism doesn't hold up on its
own. In Gurugram, the equivalent app "has been found to be using fake images to notify
users that places marked as dirty have been cleaned" — officials uploading a fake or
reused photo to close a ticket. BBMP officials were separately caught marking Sahaaya
complaints resolved when they weren't. And citizen-side reporting gets gamed too: the
Election Commission's cVIGIL app was "inundated with selfies and fake posts," and multiple
cities were found gaming the Swachh Bharat ranking itself with fake complaints.

**Conclusion:** "require a photo before closing" was solved nationally in 2016 and has
been visibly defeated since by fake/reused photos on one side and spam/fake reports on the
other. Shipping a smaller, no-backend version of that same mechanism would be redundant,
not a contribution.

**What's actually still open, as far as this search found:** nobody in the evidence I
found is verifying that the "after" photo is genuine and new — reused-image / hash
matching against prior submissions (directly answering "they... upload some other
picture"), or EXIF timestamp/GPS consistency checks against the claimed fix date and
location. That's narrower and harder to fake than "a photo exists." Next step before
building further: specifically check whether *that* is already covered too, rather than
repeating the same mistake of assuming novelty.

See `README.md` for what was previously built on the old premise — kept in the repo as-is
rather than deleted, since the tested workflow logic (status transitions, the
assign→fix→close→reopen state machine) is still reusable scaffolding regardless of which
verification layer sits on top of it.

## Dec 14, later — the fallback layer is occupied too. Abandoning this direction.

Checked whether "verify the photo itself isn't fake/reused" (the one gap the first search
left standing) was already covered, instead of assuming it was open because I hadn't seen
it. It is covered, and recently:

- **Civic Lens**, a hackathon project posted 30 Dec 2025 (weeks before this check), states
  the same problem in almost the same words and solves it the same way: "We use perceptual
  hashing to ensure the 'After' photo isn't just a duplicate of the 'Before' photo or a
  stock image from Google." It goes further than what I'd proposed, logging every status
  change to a blockchain specifically so an official can't quietly delete an inconvenient
  complaint.
- Academic/hackathon projects **SwachhSeva**, **CivicAI**, and **FixMyCity AI** all already
  combine image-similarity duplicate detection with geolocation to catch spam/fake
  submissions — the same mechanism, independently built at least three times in the last
  year.
- The fallback under *that* — EXIF/GPS metadata checks — is a known weak technique
  ("EXIF data is easily manipulated... social media platforms automatically strip EXIF
  data"), and this exact failure mode already produced a real government fraud inquiry in
  India: fake GPS-tagged photos were used to fake attendance under the rural employment
  guarantee scheme (NREGA), triggering a ministerial probe.

### Decisions worth reviewing

- **"Abandon the whole direction" may be too total a conclusion.** Everything found was
  about *general* civic-complaint accountability (sanitation, potholes, drainage). None of
  the prior art found — Swachhata, CCRS 2.0, Civic Lens, SwachhSeva — is specific to
  pedestrian/VRU infrastructure (footpaths, crossings) or routes into iRAD's crash-response
  pipeline specifically. A narrower claim — "nobody has connected pre-crash VRU hazard
  reports to iRAD's existing post-crash engineer-dispatch workflow" — was never actually
  checked and might still hold even though the generic "photo-verified civic complaint"
  idea is dead. Worth a direct search before fully closing this door.
- **Defaulting to zero-backend (localStorage) may have been over-cautious.** It kept the
  prototype robust and demoable with no setup, which was the right call under the original
  premise. But if the direction pivots to something where a real backend matters more
  (e.g. actually hitting a government-adjacent API), that choice should be revisited rather
  than carried over by default.
- **The research so far is entirely secondary-source (news coverage, app-store listings,
  devfolio pitches), not primary verification.** "Civic Lens" and "SwachhSeva" are known
  only from their own project listings/papers — neither was checked for whether the code
  actually runs, or whether they're finished, working products versus unfinished hackathon
  pitches themselves. If the next decision leans on "X already exists," it deserves the
  same scrutiny I'm asking of my own idea.

### Not verified yet

- Whether iRAD has any public-facing (non-police/non-official) submission channel at all —
  I was blocked from fetching the portal directly and never got independent confirmation.
- Whether the hackathon's actual rulebook (eligibility, originality rules, judging weights)
  rules any of this in or out — never obtained, despite asking for it earlier.
- Whether the two remaining candidate directions (helmet-wearing-behavior friction;
  two-wheeler ADAS human-factors/retrofit gap) have already had the same "prior art +
  rejected PR" check run against them that killed this one. They haven't yet — recommending
  them next without that check would repeat the exact mistake this log just documented.

## Dec 14, final — ran all three open threads in parallel, all closed. Decision made.

Ran three deep-research passes in parallel rather than sequentially, given limited time left:
(1) re-verifying whether Civic Lens/SwachhSeva/CivicAI/FixMyCity AI are real working systems
or just pitches, since killing an idea on secondary sources deserved the same scrutiny as the
idea itself; (2) a full-depth pass on helmet-wearing-behavior; (3) a full-depth pass on the
ADAS trust-gap and existing-fleet-retrofit angles.

Results:
- Civic Lens, CivicAI, and FixMyCity AI are confirmed real, working code (checked actual repos,
  not just listings) — weekend-hackathon scale, not production, but genuinely built and
  functioning. SwachhSeva is real code but explicitly non-production (20-image test set) by its
  own authors. One more project, "civicfix," was found to be the most production-like of the
  bunch (live-deployed, real ward dashboard) — and even it hasn't actually solved fake-photo
  detection (duplicate check is geo-clustering only). Verdict: the original "abandon" call
  survives, but for a sharper reason — the category is saturated by volume of near-identical
  entries, not because any one competitor is unbeatable.
- Helmet-wearing-behavior: ruled out. The real objections (heat, makeup, short-trip
  complacency) are physical/psychological, already have hardware competitors (AC helmets
  already shipping), and the one software-shaped angle (reward-for-correct-wearing) is already
  claimed by a funded government RFID pilot in Nagpur and a 2025 James Dyson Award smart-buckle
  concept (unbuilt, but conceptually first).
- ADAS trust-gap / existing-fleet retrofit: ruled out for this build specifically. Alert-accuracy
  benchmarking on Indian roads is real prior art (a peer-reviewed SAE study already attempted it
  for cars, and found reliable evaluation "highly challenging" even for trained professionals).
  The phone-only retrofit niche is genuinely empty for two-wheelers, but Microsoft Research
  India's HAMS project is a multi-year institutional effort doing the car-only version of the
  same idea — real-time computer vision on a single phone camera is not a credible solo,
  few-day build, which is exactly why the funded two-wheeler ADAS startups found earlier all use
  dedicated hardware instead.
- Checked the one remaining load-bearing assumption directly against primary sources rather
  than more secondary coverage: does iRAD have a citizen input channel at all? iRAD's own user
  manual lists exactly three user roles — Police, Transport, District Admin — no citizen role.
  MoRTH's published data-sharing policy confirms citizens get read-only access to aggregated,
  anonymised output only; third-party write access requires a formal MoU with MoRTH. The
  "pre-crash hazard reports feeding into iRAD's engineer-dispatch workflow" idea — the one
  thing that had survived every other check — isn't realistically buildable or even
  conceptually accurate. Removed from the README rather than left standing.

**Decision:** every direction investigated across this project — civic-grievance
accountability (general and the narrower VRU/iRAD-specific version), helmet bundling (already
government-solved), helmet-wearing behavior, ADAS blind-spot hardware, ADAS alert-accuracy
research, and existing-fleet retrofit — was closed out by evidence, not assumption. Rather than
force a claim of novelty that evidence keeps contradicting, or burn remaining time chasing a
seventh angle with no guarantee it survives contact with reality either, submitting the
already-built Haz-Track prototype as-is: a small, honestly-scoped, fully-tested working
artifact, explicit that its core mechanism is not original, with the research process that
reached that conclusion made part of the submission rather than hidden. See the top of
`README.md` for how this is framed for a reader encountering the submission cold.

**Conclusion:** every layer of this idea — base mechanism, AI verification, and the
anti-fraud layer under that — is occupied, the last one by multiple independent builds in
the past year alone. This isn't a scoping problem; continuing to narrow within
civic-grievance-accountability means competing with work that's already shipped, not
filling a gap. Stepping back to reconsider the two options parked earlier in this project's
research (helmet-wearing-behavior intervention; the human-factors/trust gap in two-wheeler
ADAS alerts, or the retrofit-for-existing-fleet gap neither OEMs nor the 2028 V2V mandate
address) rather than continuing to dig here.
