<p align="center">
  <img src="public/brand/icon-mark-maroon-transparent.png" alt="" width="64">
</p>

# Feature research — what else could actually go into Haz-Track, and what can't

This document answers one question honestly: **of the ideas we could bolt onto Haz-Track, which
ones are real gaps worth building, and which ones just feel new until you check?** Every idea
below was checked against real products, real research papers, or real government deployments
before being called a "gap." Nothing here is included on a hunch.

Written in plain language on purpose — no team member should need a glossary to follow this.

<p align="center">
  <img src="docs/assets/chart-research-verdicts.png" alt="Four ideas ruled out, two kept as genuine gaps" width="420">
</p>

---

## How this list was built

Two sources were used:

1. **Google Cloud's own "101 use cases" and "1,302 use cases" blueprint documents** (the ones
   you shared) — skimmed for *patterns*, not literal products, since none of their 1,400+
   examples are about road safety. The useful ones were general techniques: "verify crowdsourced
   input with an ML model," "auto-categorize free text into departments," "stream audio for
   real-time distress detection," "build a dashboard/digital-twin view of scattered field data."
   One genuinely on-point real deployment did turn up on a closer re-read: Rio de Janeiro's
   "1746" AI citizen-service chatbot (Dialogflow + Gemini), a real, large-scale system for urban
   maintenance requests — folded into Idea 4's writeup below and into the main comparison table
   in `README.md`, since it shares the exact same accountability gap as the manual apps.
2. **Fresh web research**, done just now, specifically to check: does this already exist? Who's
   already built it? Is it a hackathon toy or a government system? This is the same discipline
   the rest of this project has used (see `DEVLOG.md`) — find the evidence before claiming the
   gap.

---

## Idea 1: Crash/fall-detection SOS (helmet or phone senses a crash, auto-alerts emergency contacts)

**What it would be:** Phone or helmet sensor detects a sudden fall/impact and automatically texts
your location to emergency contacts or dispatches help.

**What already exists:** Everywhere. This is not a gap, it's a crowded parking lot.
- Commercial products: ICEdot Crash Sensor, Quin Ride (with Quin helmets), Tocsen, REALRIDER SOS,
  Bosch "Help Connect" (built into motorcycles), LIVALL smart helmets.
- At least four separate Indian student/hackathon projects doing the identical
  accelerometer+GPS+GSM pattern ("SkullRaksha," "KnowSafeMet," a Raspberry Pi version, an ESP32
  version with airbag deployment) — all using the same gyroscope-threshold technique, some
  published with 80%+ accuracy numbers.

**Verdict: do not build this.** It would be the sixth or seventh version of the same idea, with
no way to differentiate. This also confirms, from a different angle, the DEVLOG's earlier
decision to rule out helmet-tech entirely.

---

## Idea 2: Use AI/LLM to auto-categorize and auto-route hazard reports (replace Haz-Track's dumb rule-based router)

**What it would be:** Right now, `routeToAgency()` in Haz-Track is a simple if/else rule on
category. The idea: have an AI read the free-text description and automatically figure out which
category and which agency it belongs to, the way a human clerk would.

**What already exists:**
- **CivicSense** and **Jagruk** — two separate published Indian academic papers doing exactly
  this with LLMs, benchmarked against older ML methods (TF-IDF+SVM, BERT).
- **Delhi CivicNav** — a hackathon project that does this *and* resolves India's famously
  confusing overlapping civic jurisdictions (which agency owns which street), *and* auto-drafts
  bilingual complaint letters, *and* — notably — has its own "dispute solver" for escalating
  unresolved complaints, which overlaps with Haz-Track's own core mechanic.
- **Sambalpur Municipal Corporation**, working with IIT Kanpur's AI center, has this **live in
  production** right now for potholes, streetlights, and sanitation complaints.
- **NIC Assam's "Sewa Setu"** — a government-deployed agentic AI pipeline doing auto-routing,
  with automatic closure for things like payment-confirmation complaints.

**Verdict: do not build this.** This isn't just "someone already thought of it" — it's already a
production government system in at least one city, with a national government IT agency running
a second one. Building a weekend version would be strictly behind the state of the art, not
ahead of it.

---

## Idea 3: Near-miss reporting (not "this crossing is broken," but "a vehicle almost hit me")

**What it would be:** A second kind of report, separate from infrastructure hazards. Instead of
reporting a *place* that's broken, you report an *event* — someone cut too close, didn't leave
space while overtaking, ran a crossing while you were in it, etc. No fix is possible for a single
near-miss; the value is in the pattern across many of them (which junctions, which times of day,
which maneuver types are dangerous).

**What already exists globally:**
- UK: **Collideoscope** (spun out of FixMyStreet) and **CRIT** (an Australian university research
  app, since decommissioned) both let cyclists log near-misses with time/location/maneuver type.
- Academic: a well-cited 2020 smartphone-crowdsourcing paper built exactly this for bicycle
  near-misses and even proposed a danger-scoring model for hotspots.
- Commercial (city-facing, not citizen-facing): a product literally called **"Near Miss"** that
  uses AI cameras at intersections to detect near-misses automatically — but this is
  infrastructure the city installs, not something a rider or pedestrian can use today.
- India: **TARA** (Transportation Accident Reporting App, IIT Madras / World Bank-funded) exists,
  but it's a field data-collection tool *for official accident investigators after a crash has
  happened* — not a citizen near-miss channel.

**What I could not find:** an Indian, citizen-facing app that lets a two-wheeler rider or
pedestrian log a near-miss (not a crash, not a pothole — a close call) in the moment, the way
Collideoscope does for UK cyclists.

**Verdict: this is a real, narrow gap — worth building, with eyes open about its limits.**

| | |
|---|---|
| **Innovation** | Medium. The *concept* (near-miss logging) is not new — it has 10+ years of research and at least two shipped apps elsewhere. The *India-specific, two-wheeler/pedestrian-specific* version appears genuinely unbuilt. Call this "a known idea applied to an underserved segment," not "something nobody has thought of." |
| **Feasibility (solo, remaining time)** | High. This reuses almost all of Haz-Track's existing architecture — same `localStorage` store, same report list/detail UI pattern. It needs a new, smaller data shape (no "fix" workflow, no proof-of-fix photo, since there's nothing to physically repair) and a couple of new fields (maneuver type, approximate other-vehicle type). A few hours of work, not a rebuild. |
| **Technical weakness, stated plainly** | There is **no way to verify a near-miss happened**. A pothole report has a photo; a near-miss has nothing but someone's claim seconds after a scare, typed from memory. This is true of every near-miss app that exists, including the UK ones — it's an accepted limitation of the entire category, not something unique to this build. A second weakness: without a live map of other reports nearby, a user has no way to see "oh, three other people reported a near-miss at this exact junction this month," which is where most of this data's actual value lives — building that view is itself more work (see Idea 4's dashboard note below). |

---

## Idea 4: Require independent corroboration before a report counts as "verified"

**What it would be:** Right now, one person's report is one report — full stop, it goes into the
system and routes to an agency. This idea: a report only gets marked **"Verified — multiple
reports"** once a second and third *unrelated* person (different browser/session, not just
refreshing the page) report the same hazard at the same location within some time window. Until
then, it sits as "Reported — unconfirmed."

**What already exists:** The *idea* of needing multiple independent sources before trusting
crowdsourced information is old and well-studied — it's standard practice in crisis-mapping and
disaster-response platforms (Ushahidi-era research, the "Verification Handbook" used by
journalists, a decade of papers on "how do you trust a crowd"). What I could not find is a single
**civic hazard-reporting product** — not Swachhata, not CCRS 2.0, not Civic Lens, not any of the
roughly six near-duplicate projects found earlier in this project's research, and not Rio de
Janeiro's AI-powered "1746" citizen chatbot (real, 30,000+ monthly conversations, checked against
Google Cloud's own catalog of government AI deployments) — that implements this as a working
feature. Every one of them checks for duplicate/reused *photos*, or routes requests faster with
AI, but none of them use "how many unrelated people reported this" as a trust signal.

**Verdict: this is the most defensible of the four ideas — genuinely not found anywhere, and
cheap to build.**

| | |
|---|---|
| **Innovation** | Medium-high for this specific product category. The underlying idea isn't new to the world (crisis-mapping research got there over a decade ago), but applying it to small-scale civic hazard reports — rather than disaster response — doesn't appear to have been done before, at least not as a shipped product among the civic-tech apps already surveyed. |
| **Feasibility (solo, remaining time)** | High. Technically simple: tag each report submission with an anonymous per-browser identifier already available via `localStorage` (no login needed), and when a *second* report comes in from a *different* identifier within, say, 500m and 14 days of an existing open report, bump a `corroboration` count and flip a badge. This is a small, well-scoped addition to `lib/logic.ts` and the report list UI — a few hours, not days. |
| **Technical weakness, stated plainly** | This is **trivially gameable**. Clearing browser storage, using a private/incognito window, or just opening the app on a second phone produces a "different" anonymous reporter with zero effort — so a bad-faith user (or an agency gaming its own numbers down) can fake corroboration as easily as a single fake report. Every serious corroboration system in the research literature solves this with **real identity** (phone-number verification, login) — which Haz-Track explicitly does not have, and adding it is out of scope for a few-day solo build. So this feature is a **soft signal for a human reviewer to notice**, not a hard guarantee. It should be presented as exactly that, not oversold as "we solved astroturfing." |

---

## Smaller additions worth a mention (not full gap research, just genuinely cheap wins)

- **Geographic dashboard view** — Haz-Track already stores lat/lng per report but only shows a
  flat list + an agency leaderboard. A simple heatmap/cluster view of unresolved and
  repeatedly-reopened reports would make the existing data far more readable to someone
  evaluating the project at a glance — this is a visualization improvement, not a new mechanic,
  and genuinely low-risk to add.
- **Voice-note report option** (inspired loosely by the Google Cloud catalog's "stream audio,
  transcribe, act on it" pattern used for call-center and in-transit-safety use cases) — letting
  someone describe a hazard or near-miss by speaking instead of typing. This is an accessibility
  nicety, not a safety mechanism, and should be scoped as such if added — it doesn't change what
  the app *does*, just who can use it comfortably (useful for older pedestrians, or anyone
  reporting one-handed while still on their bike at a red light).

---

## Real-world scenarios, made concrete

**Scenario A — near-miss reporting, working as intended.** Priya rides a scooter to college every
morning down a stretch of road where a city bus regularly swings wide while overtaking two-wheelers
at a narrow bend. Nothing has ever actually hit her, so there's no crash to report and no pothole
to photograph — today's civic apps have no slot for what just happened. With near-miss reporting,
she logs it in under 15 seconds: location (auto-filled via GPS), maneuver type ("unsafe
overtake"), vehicle type ("bus"). Over three weeks, 11 other riders log near-misses at the same
bend. No single report would have justified fixing anything — eleven, clustered at one spot,
at least makes a case for a traffic-calming study, where a single "a bus was scary" message would
have gone nowhere.

**Scenario B — near-miss reporting, failing as expected.** A delivery rider has a dispute with a
local car owner over a parking spot. He logs five fake "near-miss, unsafe overtake" reports
against a vehicle matching the owner's car over two days, from two different phones. Nothing in
the system catches this — there's no photo to fake-detect, because there's nothing to photograph.
This is the technical weakness from Idea 3's table, played out: the system has no defense here,
and shouldn't be presented as if it does.

**Scenario C — corroboration threshold, working as intended.** A footpath near a school has been
encroached on by construction debris for two weeks, forcing children to walk in the traffic lane.
One parent reports it Monday morning. It sits as "Reported — unconfirmed." By Wednesday, three
more parents — on three different phones, none of whom know each other — have reported the same
spot. The report flips to "Verified — multiple reports," and that badge is what a time-pressured
agency reviewer sees first in a queue of 40 open tickets — a reasonable, if imperfect, way to
triage attention toward things more than one person actually experienced.

**Scenario D — corroboration threshold, failing as expected.** A ward engineer under pressure
to show a low open-ticket count opens the app in a private browser window three times on his own
phone and "corroborates" a minor, already-scheduled repair to make it look resolved faster than it
is. The system cannot tell this apart from three real pedestrians — because, per the Idea 4
weakness note, it has no real identity behind "different reporter."

---

## What I actually recommend building, given the time left

Out of four ideas investigated, **two are dead on arrival** (crash-detection SOS, AI
auto-routing) because they're already built — one of them by a state government. **Two are
real, narrow, buildable gaps**: near-miss reporting as a new report type, and an
independent-corroboration badge on existing hazard reports. Both reuse Haz-Track's existing
architecture almost entirely, both are honestly described above as soft/gameable rather than
oversold, and both are small enough to actually finish and test — not just describe — in the
time left.

## What I want to do now

Build both of the surviving ideas directly into the existing Haz-Track codebase, the same way
everything else in this repo was built — with real data types, real unit tests for the new logic
(especially the "when does corroboration actually flip the badge" rule, since that's exactly the
kind of logic that's easy to get subtly wrong), and an honest update to `README.md`'s "untested
surface area" section once they're in, rather than quietly adding features without naming their
limits the way the rest of this project has been careful to do. Concretely, next:

1. Extend `lib/types.ts` and `lib/logic.ts`: add a `near_miss` report shape (no photo/fix
   workflow) and a `corroboration` mechanism (reporter fingerprint, distance/time window, badge
   state) — with unit tests for both before touching the UI.
2. Add the near-miss report form (reusing `app/report/new/page.tsx`'s patterns) and the
   corroboration badge to the existing report list/detail views.
3. Add the small geographic cluster view to the dashboard, since it makes everything else more
   readable at a glance — matches your instruction to make this understandable by anyone, not
   just someone reading a table of numbers.
4. Update `README.md` and `DEVLOG.md` with this research and these two features' own named
   weaknesses, and re-run the full verify (`test`, `build`, `lint`) before repackaging.

I'll start on step 1 now unless you want to change the scope first — for instance, dropping the
corroboration feature (the more gameable of the two) and spending that time polishing the
near-miss flow and dashboard instead, or vice versa.
