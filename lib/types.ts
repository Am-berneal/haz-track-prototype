// Core data model for the hazard-accountability prototype.
// Scope note: this models the mechanism that extends iRAD's existing
// crash-response workflow (officer alert -> site visit -> logged outcome)
// to PRE-crash hazard reports, with the one piece no existing Indian
// civic system has: independently-visible, cumulative proof-of-fix.

export type HazardCategory =
  | "missing_footpath"
  | "blocked_crossing"
  | "no_streetlight"
  | "damaged_road"
  | "missing_signage";

export type ReportStatus =
  | "reported"
  | "assigned"
  | "fix_submitted"
  | "closed"
  | "reopened";

export interface Agency {
  id: string;
  name: string;
  jurisdiction: string;
}

export interface StatusEvent {
  status: ReportStatus;
  at: string; // ISO timestamp
  note?: string;
  photoUrl?: string; // required for fix_submitted
}

export interface HazardReport {
  id: string;
  category: HazardCategory;
  description: string;
  lat: number;
  lng: number;
  locationLabel: string;
  photoUrl: string; // the hazard photo at report time
  reportedAt: string; // ISO timestamp
  agencyId: string;
  status: ReportStatus;
  history: StatusEvent[];
  reopenCount: number; // the core accountability signal
  // Optional: an anonymous, per-browser id (lib/anonId.ts), not a real user
  // account — there is no auth in this prototype. Lets "My Reports" filter
  // to reports submitted from this browser without pretending to have
  // real identity/auth. Undefined on seed data (nobody "submitted" those).
  reporterId?: string;
}

export interface AgencyStats {
  agencyId: string;
  agencyName: string;
  totalReports: number;
  closedReports: number;
  totalReopens: number;
  reportsReopenedTwicePlus: number;
}

// A near-miss is a distinct, smaller report type (Idea 3 in
// FEATURE-RESEARCH.md): "a vehicle almost hit me," not "this place is
// broken." No fix workflow, no proof-of-fix photo (nothing to photograph) —
// deliberately: the value is in the pattern across many reports, not in any
// single one being independently verified. See FEATURE-RESEARCH.md for why
// that's a named, accepted limitation rather than an oversight.
export type NearMissManeuver =
  | "unsafe_overtake"
  | "no_space_at_junction"
  | "ran_crossing"
  | "other";

export type NearMissVehicleType =
  | "two_wheeler"
  | "car"
  | "bus"
  | "truck"
  | "auto_rickshaw"
  | "unknown";

export interface NearMissReport {
  id: string;
  maneuver: NearMissManeuver;
  otherDescription?: string; // required when maneuver === "other"
  vehicleType?: NearMissVehicleType;
  lat: number;
  lng: number;
  locationLabel: string;
  reportedAt: string; // ISO timestamp
  reporterId?: string;
}
