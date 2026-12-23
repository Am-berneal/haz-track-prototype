<<<<<<< HEAD
import { Agency, HazardReport } from "./types";
import { assignReport, closeReport, createReport, reopenReport, resetIdCounter, submitFix } from "./logic";

// Realistic seed data, modelled on real, documented complaint patterns
// (missing footpaths forcing pedestrians onto the carriageway, blocked
// pedestrian crossings, unlit stretches) rather than invented scenarios.

export const AGENCIES: Agency[] = [
  { id: "AG-BBMP-ENG-1", name: "City Engineering Dept, Ward 12", jurisdiction: "Ward 12" },
  { id: "AG-BBMP-ENG-2", name: "City Engineering Dept, Ward 47", jurisdiction: "Ward 47" },
  { id: "AG-TRAFFIC-1", name: "Traffic Police, East Division", jurisdiction: "East Division" },
  { id: "AG-PWD-1", name: "Public Works Dept, Arterial Roads", jurisdiction: "Arterial Roads" },
];

const PLACEHOLDER_PHOTO = "/fixtures/hazard-placeholder.svg";
const PLACEHOLDER_FIX_PHOTO = "/fixtures/fix-placeholder.svg";

export function buildSeedReports(): HazardReport[] {
  resetIdCounter(1000);

  const reports: HazardReport[] = [];

  // 1) Missing footpath near a school -- reported, still untouched.
  const r1 = createReport({
    category: "missing_footpath",
    description:
      "No footpath for ~300m outside Municipal Primary School; children walk on the carriageway at dismissal time.",
    lat: 12.9719,
    lng: 77.5937,
    locationLabel: "Outer Ring Road service lane, near Municipal Primary School",
    photoUrl: PLACEHOLDER_PHOTO,
    agencyId: "AG-PWD-1",
    now: "2026-11-02T08:15:00.000Z",
  });
  reports.push(r1);

  // 2) Blocked pedestrian crossing -- assigned, awaiting fix.
  let r2 = createReport({
    category: "blocked_crossing",
    description: "Zebra crossing at the bus stop junction is obstructed by parked autos every evening 6-9pm.",
    lat: 12.9634,
    lng: 77.6033,
    locationLabel: "Junction outside Ward 47 bus terminus",
    photoUrl: PLACEHOLDER_PHOTO,
    agencyId: "AG-TRAFFIC-1",
    now: "2026-11-05T17:40:00.000Z",
  });
  r2 = assignReport(r2, "2026-11-06T09:00:00.000Z");
  reports.push(r2);

  // 3) Damaged road / pothole -- went through the full cycle, fixed
  //    and verified. Shows the system working as intended.
  let r3 = createReport({
    category: "damaged_road",
    description: "Large pothole at lane merge point, two-wheeler riders swerving into oncoming traffic to avoid it.",
    lat: 12.9552,
    lng: 77.6208,
    locationLabel: "Service road merge, Ward 12",
    photoUrl: PLACEHOLDER_PHOTO,
    agencyId: "AG-BBMP-ENG-1",
    now: "2026-10-20T07:30:00.000Z",
  });
  r3 = assignReport(r3, "2026-10-21T10:00:00.000Z");
  r3 = submitFix(r3, PLACEHOLDER_FIX_PHOTO, "Pothole filled and compacted.", "2026-10-24T14:00:00.000Z");
  r3 = closeReport(r3, "2026-10-25T09:00:00.000Z");
  reports.push(r3);

  // 4) The case the whole feature exists for: marked "closed" without a
  //    real fix, reopened by the public, more than once -- and that
  //    history stays visible against the agency instead of disappearing.
  let r4 = createReport({
    category: "no_streetlight",
    description: "Stretch of road near the railway underpass has no working streetlight; pedestrians invisible to riders after 7pm.",
    lat: 12.9811,
    lng: 77.5899,
    locationLabel: "Railway underpass approach, Ward 47",
    photoUrl: PLACEHOLDER_PHOTO,
    agencyId: "AG-BBMP-ENG-2",
    now: "2026-09-10T19:00:00.000Z",
  });
  r4 = assignReport(r4, "2026-09-12T10:00:00.000Z");
  r4 = submitFix(r4, PLACEHOLDER_FIX_PHOTO, "Marked resolved by field engineer.", "2026-09-18T11:00:00.000Z");
  r4 = closeReport(r4, "2026-09-18T11:05:00.000Z");
  r4 = reopenReport(r4, "Light still not working as of site visit on 25 Sept.", "2026-09-25T18:30:00.000Z");
  r4 = assignReport(r4, "2026-09-26T09:00:00.000Z");
  r4 = submitFix(r4, PLACEHOLDER_FIX_PHOTO, "Bulb replaced.", "2026-10-02T12:00:00.000Z");
  r4 = closeReport(r4, "2026-10-02T12:10:00.000Z");
  r4 = reopenReport(r4, "Still dark at night -- wiring fault, not the bulb. Photo attached from 10 Oct, 8pm.", "2026-10-10T20:15:00.000Z");
  reports.push(r4);

  // 5) Missing signage -- freshly reported, untouched.
  const r5 = createReport({
    category: "missing_signage",
    description: "No pedestrian-crossing-ahead sign before the blind curve; two near-misses reported by residents this month.",
    lat: 12.9477,
    lng: 77.6101,
    locationLabel: "Blind curve, arterial road km 4.2",
    photoUrl: PLACEHOLDER_PHOTO,
    agencyId: "AG-PWD-1",
    now: "2026-11-10T06:50:00.000Z",
  });
  reports.push(r5);

  return reports;
}
=======
import { Group, QuickQuestion } from "./types";

// Mock data only — this prototype has no backend. Figures mirror the
// sample data baked into the original Stitch-exported HTML pages so the
// screens stay internally consistent with each other (e.g. "78 out of
// 100" on Score Results matches the "64 → 78" trend on Score History).
export const GROUPS: Group[] = [
  {
    id: "lakshmi-mahila-mandal",
    name: "Lakshmi Mahila Mandal",
    memberCount: 14,
    activeSince: "June 2025",
    status: "scored",
    groupScore: 78,
    groupScoreLabel: "Strong standing",
    groupScoreStatus: "strong",
    groupRepaymentRate: "94%",
    monthsActive: 18,
    individualScore: 74,
    individualScoreLabel: "Good standing",
    individualScoreStatus: "good",
    whatHelped: [
      "Steady repayment history across all 14 members",
      "Group has been active 18 months without missed meetings",
      "Regular monthly savings kept in the group account",
    ],
    estimatedLoanRange: "₹20,000 – ₹50,000",
    members: [
      { id: "kamla-devi", name: "Kamla Devi", scoreLabel: "Strong", scoreBarFraction: 0.83 },
      { id: "sunita-kumari", name: "Sunita Kumari", scoreLabel: "Strong", scoreBarFraction: 0.92 },
      { id: "meena-verma", name: "Meena Verma", scoreLabel: "Building", scoreBarFraction: 0.58 },
      { id: "radha-patel", name: "Radha Patel", scoreLabel: "Strong", scoreBarFraction: 0.75 },
      { id: "asha-yadav", name: "Asha Yadav", scoreLabel: "Strong", scoreBarFraction: 0.83 },
      { id: "geeta-sharma", name: "Geeta Sharma", scoreLabel: "Building", scoreBarFraction: 0.67 },
    ],
    groupTimeline: [
      {
        date: "10 Nov 2026",
        icon: "check_circle",
        tone: "success",
        title: "Loan fully repaid",
        description: "Group repaid the community tailoring loan on schedule.",
      },
      {
        date: "15 Aug 2026",
        icon: "trending_up",
        tone: "success",
        title: "3 on-time cycles reached",
        description: "All 14 members completed three straight monthly repayments.",
      },
      {
        date: "02 May 2026",
        icon: "schedule",
        tone: "warning",
        title: "Missed payment recorded",
        description: "One installment was 5 days late and settled the following week.",
      },
      {
        date: "12 Jan 2026",
        icon: "person_add",
        tone: "neutral",
        title: "New member joined",
        description: "Geeta Sharma joined the group, bringing total membership to 14.",
      },
    ],
    myTimeline: [
      {
        date: "05 Nov 2026",
        icon: "check_circle",
        tone: "success",
        title: "On-time repayment",
        description: "Your monthly loan installment was recorded on time.",
      },
      {
        date: "14 Jul 2026",
        icon: "savings",
        tone: "success",
        title: "6 months steady savings",
        description: "Completed six straight months of regular SHG savings.",
      },
      {
        date: "18 Mar 2026",
        icon: "account_balance_wallet",
        tone: "neutral",
        title: "First loan cycle started",
        description: "Started your sewing machine loan through the group.",
      },
    ],
    groupScoreHistory: [
      { monthLabel: "Jan", score: 64 },
      { monthLabel: "Feb", score: 63 },
      { monthLabel: "Mar", score: 62 },
      { monthLabel: "Apr", score: 61 },
      { monthLabel: "May", score: 57 },
      { monthLabel: "Jun", score: 60 },
      { monthLabel: "Jul", score: 65 },
      { monthLabel: "Aug", score: 68 },
      { monthLabel: "Sep", score: 70 },
      { monthLabel: "Oct", score: 71 },
      { monthLabel: "Nov", score: 72 },
      { monthLabel: "Dec", score: 78 },
    ],
    myScoreHistory: [
      { monthLabel: "Jan", score: 60 },
      { monthLabel: "Feb", score: 61 },
      { monthLabel: "Mar", score: 62 },
      { monthLabel: "Apr", score: 64 },
      { monthLabel: "May", score: 65 },
      { monthLabel: "Jun", score: 66 },
      { monthLabel: "Jul", score: 68 },
      { monthLabel: "Aug", score: 69 },
      { monthLabel: "Sep", score: 70 },
      { monthLabel: "Oct", score: 71 },
      { monthLabel: "Nov", score: 72 },
      { monthLabel: "Dec", score: 74 },
    ],
  },
  {
    id: "savitri-bai-shg",
    name: "Savitri Bai SHG",
    memberCount: 11,
    activeSince: "March 2026",
    status: "building",
    cyclesCompleted: 1,
    cyclesNeeded: 2,
  },
  {
    id: "narmada-sakhi-sangh",
    name: "Narmada Sakhi Sangh",
    memberCount: 18,
    activeSince: "September 2024",
    status: "scored",
    groupScore: 82,
    groupScoreLabel: "Strong standing",
    groupScoreStatus: "strong",
    groupRepaymentRate: "96%",
    monthsActive: 27,
    individualScore: 80,
    individualScoreLabel: "Strong standing",
    individualScoreStatus: "strong",
    whatHelped: [
      "Highest repayment consistency across all groups in this block",
      "27 months active with zero missed meetings",
    ],
    estimatedLoanRange: "₹30,000 – ₹70,000",
    members: [],
    groupTimeline: [],
    myTimeline: [],
    groupScoreHistory: [],
    myScoreHistory: [],
  },
  {
    id: "kaveri-udyogini-group",
    name: "Kaveri Udyogini Group",
    memberCount: 12,
    activeSince: "January 2025",
    status: "scored",
    groupScore: 71,
    groupScoreLabel: "Strong standing",
    groupScoreStatus: "strong",
    groupRepaymentRate: "88%",
    monthsActive: 14,
    individualScore: 69,
    individualScoreLabel: "Good standing",
    individualScoreStatus: "good",
    whatHelped: ["Steady monthly savings", "No missed meetings in the last 14 months"],
    estimatedLoanRange: "₹15,000 – ₹40,000",
    members: [],
    groupTimeline: [],
    myTimeline: [],
    groupScoreHistory: [],
    myScoreHistory: [],
  },
  {
    id: "tulsi-gramin-bachat",
    name: "Tulsi Gramin Bachat",
    memberCount: 16,
    activeSince: "May 2026",
    status: "building",
    cyclesCompleted: 1,
    cyclesNeeded: 2,
  },
];

export function getGroup(id: string): Group | undefined {
  return GROUPS.find((g) => g.id === id);
}

export const QUICK_QUESTIONS: QuickQuestion[] = [
  "Why is my score different from my group's?",
  "How can I improve it?",
  "Something in my group's record looks incorrect.",
];
>>>>>>> e7fc8a23b4f9b31916e70e6a42439f233a9c7af6
