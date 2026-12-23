import { Agency, HazardReport, NearMissReport } from "./types";
import {
  assignReport,
  closeReport,
  createNearMissReport,
  createReport,
  reopenReport,
  resetIdCounter,
  submitFix,
} from "./logic";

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

// Seed near-miss reports (Idea 3, FEATURE-RESEARCH.md) -- a separate,
// deliberately smaller data shape, independent of the hazard-report id
// sequence above (own resetIdCounter call, own prefix: NM-).
export function buildSeedNearMisses(): NearMissReport[] {
  resetIdCounter(2000);

  return [
    createNearMissReport({
      maneuver: "unsafe_overtake",
      vehicleType: "bus",
      lat: 12.9811,
      lng: 77.5899,
      locationLabel: "Railway underpass approach, Ward 47",
      now: "2026-11-12T08:05:00.000Z",
    }),
    createNearMissReport({
      maneuver: "no_space_at_junction",
      vehicleType: "car",
      lat: 12.9811,
      lng: 77.5902,
      locationLabel: "Railway underpass approach, Ward 47",
      now: "2026-11-14T18:40:00.000Z",
    }),
    createNearMissReport({
      maneuver: "ran_crossing",
      vehicleType: "two_wheeler",
      lat: 12.9634,
      lng: 77.6033,
      locationLabel: "Junction outside Ward 47 bus terminus",
      now: "2026-11-16T09:12:00.000Z",
    }),
    createNearMissReport({
      maneuver: "other",
      otherDescription: "Auto reversed out of a side lane without looking, almost hit me on my scooter.",
      vehicleType: "auto_rickshaw",
      lat: 12.9477,
      lng: 77.6101,
      locationLabel: "Blind curve, arterial road km 4.2",
      now: "2026-11-18T07:55:00.000Z",
    }),
  ];
}
