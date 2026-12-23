<p align="center">
  <img src="public/brand/lockup-maroon-transparent.png" alt="Haz-Track" width="320">
</p>

# Page plan, Google Stitch prompts, and logo prompt

This covers three things you asked for: the full page list (7+ pages, login/OTP excluded from
the count as requested), ready-to-paste prompts for Google Stitch to generate UI designs for
each page, and a prompt for Gemini to generate a logo. None of this replaces the working
Next.js code in this repo — it's the design layer to go with it (for the pitch deck, or to
reskin the real app later).

> **Superseded by the shipped design:** the style guide and logo prompt below were written
> before the prototype was restyled. The 3 built pages (Dashboard, Report a Hazard, Report
> Detail) and the actual logo now ship in an **IIT Madras-inspired maroon (`#7a1330`) and gold
> (`#d4a017`) palette** instead of the safety-orange described below — see `app/globals.css` for
> the exact tokens and `public/brand/` for the final logo files. The prompts are left as
> originally written (useful as-is for the 5 *planned* pages below), with the palette line in
> each one needing a one-word swap: "safety-orange" → "maroon-and-gold."

---

## The page list

**Excluded from the count, as asked, but listed because they still need to exist in the flow:**
- **Login** — phone number entry
- **OTP Verification** — 6-digit code entry, resend timer

**The 7+ pages (8 total):**

| # | Page | Status in this repo | What it's for |
|---|------|---|---|
| 1 | **Dashboard / Home** | Built (`app/page.tsx`) | Status filters, agency accountability panel, report list |
| 2 | **Report a Hazard** | Built (`app/report/new/page.tsx`) | Category, description, GPS, photo, submit |
| 3 | **Report a Near-Miss** | Planned (see `FEATURE-RESEARCH.md`) | Maneuver type, other-vehicle type, no photo required |
| 4 | **Report Detail / Timeline** | Built (`app/report/[id]/page.tsx`) | Status history, assign/fix/close/dispute actions |
| 5 | **Agency Accountability Leaderboard** | Planned (currently a dashboard section, not a full page) | Full ranked view, sortable, filterable by ward |
| 6 | **Hazard Map** | Planned | Geographic cluster/heatmap of unresolved + reopened reports |
| 7 | **My Reports** | Planned | A user's own submission history and their statuses |
| 8 | **Settings** | Planned (bonus) | Language switcher, notification preferences |
| — | **Research & prior art** *(not in the original 8)* | Built (`app/research/page.tsx`) | The comparison table and topics from `README.md`, live in the app — added so the research is visible in the demo itself, not only in the submission PDF |

The language switcher already works today (English/Hindi) on page 1 — see the root `README.md`
for what's wired up vs. what's next.

---

## How to use the Stitch prompts

Go to [Google Stitch](https://stitch.withgoogle.com), start a new project, and paste one prompt
per screen. Do the **Design system prompt** first in its own screen/session if Stitch supports a
shared style reference in your plan — otherwise, paste the "style guide" block at the top of
*every* page prompt so the screens stay visually consistent with each other (Stitch doesn't
remember earlier screens' styling by default).

### Shared style guide block (paste at the top of every prompt below)

```
Design language: clean, high-contrast civic-safety app for India, mobile-first (375px width
primary, must also look correct at tablet width). NOT playful or consumer-social — this is a
safety-accountability tool, closer in tone to a government transparency dashboard than a
lifestyle app. Primary color: a deep safety-orange (#D7530D or similar) for primary actions and
alerts, used sparingly. Neutral palette otherwise: off-white background (#FAFAF9), near-black
text (#171412), soft gray borders. Status colors: green for closed/resolved, amber for
assigned/in-progress, red for reopened/disputed — colorblind-safe, never color-only (always pair
with a text label or icon). Typography: a clean geometric sans-serif, strong hierarchy, generous
line-height for readability by non-technical users including older adults. Must support both
Latin and Devanagari script in the same layouts without breaking — leave extra vertical room in
text containers for Hindi text, which runs taller than English. Iconography: simple line icons,
no gradients, no 3D, no stock-photo-style illustrations of people. Rounded corners (8-12px),
subtle shadows only on cards, no heavy drop-shadows. This is NOT a logo or brand-identity prompt
— do not invent a new logo per screen, just show a simple wordmark "Haz-Track" in the header.
```

### 1. Login screen (not in the 7-page count, but needed for the flow)

```
[paste style guide above]

Screen: Login. A single centered card on a full-height background. Headline: "Report hazards.
Hold agencies accountable." Subheading: one line explaining this is a two-wheeler and pedestrian
road-safety reporting app for India. A single phone-number input field with a "+91" prefix
already filled in and locked, large touch-friendly digit input, a primary button labeled "Send
OTP". Below the button, small print: "By continuing, you agree this is a prototype — no real
agency integration yet." A language toggle (English / हिन्दी) in the top-right corner, small and
unobtrusive. No social-login buttons, no email option — phone number only.
```

### 2. OTP verification screen (not in the 7-page count)

```
[paste style guide above]

Screen: OTP Verification. Centered card. Headline: "Enter the 6-digit code sent to +91 98XXXXXX21."
Six individual square OTP input boxes in a row, large and touch-friendly, auto-advancing. Below
them, a muted countdown timer "Resend code in 00:28" that becomes an active link "Resend code"
once it hits zero. Primary button "Verify" below, disabled/greyed until all 6 digits are filled.
A small "Change number" text link beneath everything, secondary styling.
```

### 3. Dashboard / Home

```
[paste style guide above]

Screen: Dashboard / Home for a logged-in user. Top bar: "Haz-Track" wordmark on the left,
language switcher dropdown on the right. Below it, a short one-sentence tagline about reporting
hazards and public accountability. A prominent primary button "Report a hazard" and a secondary
button "Report a near-miss" side by side. Below that, an "Agency Accountability" card section
with a red-tinted alert-style list: each row shows an agency name, a count of total reports, and
a bold large number for "disputed closures" with a small label underneath — this is the most
visually important element on the page after the two report buttons. Below that, a horizontal
row of pill-shaped filter chips: All / Reported / Assigned / Fix submitted / Closed / Reopened.
Below the chips, a two-column grid (single column on mobile) of report cards, each showing a
small category icon, a one-line description, a colored status badge, agency name, and — if
applicable — a small red "reopened Nx" warning tag.
```

### 4. Report a Hazard (new report form)

```
[paste style guide above]

Screen: Report a Hazard form. Back arrow + title "Report a hazard" in the header. Form fields
top to bottom: a category selector shown as a grid of 5 tappable icon tiles (missing footpath,
blocked crossing, no streetlight, damaged road, missing signage) with the selected one
highlighted in the primary orange; a multi-line description text area with placeholder text
"What's wrong, and where exactly?"; a location field with a text input plus a secondary button
"Use my GPS location" that shows a small map pin icon; a photo upload area styled as a large
dashed-border tap target with a camera icon and the text "Add a photo" — once a photo is added,
show a thumbnail preview with a small "x" to remove it. A full-width primary button "Submit
report" fixed at the bottom of the screen, above the device's safe-area inset.
```

### 5. Report a Near-Miss

```
[paste style guide above]

Screen: Report a Near-Miss form. Visually similar structure to the hazard form but with a
distinct accent — use a slightly different header color treatment (not alarming, more
informational-blue tint) to signal this is a different kind of report, not a duplicate of the
hazard form. Header: "Report a near-miss" with a one-line explainer underneath: "Nothing hit
you, but something almost did. No photo needed." Fields: a "What happened" selector as a vertical
list of large tappable rows with icons — "Unsafe overtake / too close", "No space given at a
junction", "Ran a crossing while I was in it", "Other" (with a text field that appears only when
"Other" is selected); a secondary optional field "Other vehicle type (if known)" as a small set
of icon chips (two-wheeler, car, bus, truck, auto-rickshaw, unknown); a location field identical
in style to the hazard form. Full-width primary button "Submit" at the bottom. No photo upload
section anywhere on this screen — that absence is intentional and should look like a clean,
simple form, not like something is missing.
```

### 6. Report Detail / Timeline

```
[paste style guide above]

Screen: Report Detail. Header with back arrow, category icon, and a colored status badge
top-right. Below the header, the full-width photo of the hazard. Below the photo, the
description text and location label. A prominent badge row showing either "Verified — multiple
reports" in a confident green pill with a small people/group icon, or "Reported — unconfirmed"
in a neutral gray pill — this distinction should be easy to spot at a glance. If the report has
ever been reopened, show a bold red banner above the timeline: "This report has been reopened
2 times. That count is permanent and public." Below that, a vertical timeline/stepper showing
each status change as a dot-and-line list (Reported → Assigned → Fix submitted → Closed →
Reopened), each entry with a timestamp, a short note if present, and a small thumbnail if a
photo was attached to that specific step (e.g. the proof-of-fix photo). At the bottom, a set of
context-appropriate action buttons depending on current status: "Assign", "Submit fix", "Verify
& close", or "Dispute this closure" (styled in red/outline to visually signal it's a serious,
less-common action).
```

### 7. Agency Accountability Leaderboard

```
[paste style guide above]

Screen: Agency Accountability Leaderboard (full page, not a dashboard widget). Header: "Agency
accountability" with a one-line explainer: "Ranked by disputed closures — not by how many
reports an agency receives." A sort/filter row: a dropdown for "Ward" or "Zone" and a toggle for
"This month / All time". Below it, a ranked list where each row is a full-width card: rank
number on the left in a circle, agency name and a small subtitle (which ward/division), then
three stat columns — "Total reports", "Reopened 2+ times", and a large bold "Total disputed
closures" number that is the primary visual anchor of each row, styled in red when above zero
and muted gray when zero. The worst-performing agency (highest disputed closures) should visually
stand out at the top without needing a "worst" label — size and color do the work.
```

### 8. Hazard Map

```
[paste style guide above]

Screen: Hazard Map (full-screen map view). A full-bleed map background (muted, low-saturation
map style so markers stand out) with a floating search/filter bar pinned near the top —
category filter chips and a status filter, both collapsible into a single "Filters" button on
small screens. Markers on the map: color-coded circular pins (red for reopened/disputed, amber
for in-progress, green for resolved, gray for unconfirmed), with denser areas shown as a
clustered number-in-circle rather than overlapping pins. A bottom sheet, partially visible by
default and expandable by dragging up, listing the reports visible in the current map viewport
as compact rows. A floating "Report here" button near the bottom-right that pre-fills location
from the map center if tapped.
```

### 9. My Reports

```
[paste style guide above]

Screen: My Reports. Header: "My reports" with a count, e.g. "4 reports". A simple vertical list
of the user's own submitted reports, each card showing category icon, short description, status
badge, and relative time ("3 days ago"). An empty state (show this as a secondary variant if
possible): a simple centered illustration-free message — "You haven't submitted any reports yet"
— with a primary button "Report a hazard" directly below it.
```

### 10. Settings

```
[paste style guide above]

Screen: Settings. Simple list-style settings page, header "Settings". First section: "Language"
with the two options English and हिन्दी shown as a two-way segmented control or radio list, the
active one clearly highlighted. A one-line gray helper text underneath: "Saved on this device
only." Second section: "Notifications" with 2-3 toggle switches (e.g. "Notify me when my report
changes status", "Notify me about near-miss hotspots near me"). Third section, visually
de-emphasized at the bottom: "About" with the app version and a plain-text link-style row "View
on GitHub".
```

---

## Gemini prompt for the logo

Paste this into Gemini (or any Gemini-powered image tool) to generate the app icon/logo. It's
written to avoid generic road-safety clichés (no stock traffic-cone-and-exclamation-mark
icons) and to stay clearly original — no existing brand, mascot, or government emblem
referenced or implied.

```
Design a simple, modern app icon/logo for "Haz-Track", a road-safety hazard-reporting and
accountability app for India. The icon should work at very small sizes (as a phone home-screen
icon) as well as large (a poster or pitch-deck title slide), so keep it to one strong, simple
shape rather than a detailed scene.

Concept direction: combine the idea of a location pin (reporting where a hazard is) with the
idea of a closed loop that doesn't fully close — a visual metaphor for "a problem that keeps
getting reopened until it's actually fixed," which is the app's core idea. For example: a
rounded pin or shield shape with a single deliberate gap or break in its outline, like a circuit
that hasn't completed — avoid making this look like a broken/damaged object; it should read as
"in progress" or "watching," not "failure."

Style: flat, geometric, minimal — 2 colors maximum plus a neutral background. Primary color: a
deep, confident safety-orange (not neon, not pastel) paired with near-black or dark charcoal.
No gradients, no 3D bevels, no drop shadows, no photographic elements, no human figures, no
helmets, no bicycles, no traffic cones, no exclamation marks, no generic "warning triangle"
shapes — those are overused in this space and the goal is something that doesn't look like
every other road-safety app icon. No text, letters, or wordmark inside the icon itself — it
needs to work as a pure symbol. The result should feel trustworthy and civic (closer to a
transit-authority or public-utility mark) rather than playful or corporate-startup.

Output as a clean icon on a plain, solid, single-color background, centered, with even padding
on all sides, suitable for cropping into a square app-icon format.
```

### If you also want a wordmark (logo + text lockup)

```
Using the icon concept above as the mark, create a horizontal lockup with the wordmark
"Haz-Track" set in a clean, geometric sans-serif typeface, medium-to-bold weight, all improved
letter-spacing, in the same near-black or dark charcoal color as the icon's secondary color (not
the orange — reserve the orange for the icon only, so it keeps its visual weight as an accent).
The icon sits to the left, vertically centered against the wordmark's cap-height. Plain
background, no border, no tagline included in this version.
```
