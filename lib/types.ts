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
}

export interface AgencyStats {
  agencyId: string;
  agencyName: string;
  totalReports: number;
  closedReports: number;
  totalReopens: number;
  reportsReopenedTwicePlus: number;
}
