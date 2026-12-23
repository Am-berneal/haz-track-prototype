<<<<<<< HEAD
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
=======
export type ScoreStatus = "strong" | "good" | "building" | "needs-care";

export type Member = {
  id: string;
  name: string;
  scoreLabel: "Strong" | "Building";
  scoreBarFraction: number; // 0..1, matches the small inline bar on each member card
};

export type TimelineEvent = {
  date: string; // display string, e.g. "10 Nov 2026"
  icon: string; // Material Symbols icon name
  tone: "success" | "warning" | "neutral";
  title: string;
  description: string;
};

export type ScoreHistoryPoint = {
  monthLabel: string;
  score: number;
};

export type Group = {
  id: string;
  name: string;
  memberCount: number;
  activeSince: string;
  status: "scored" | "building"; // "building" = not enough cycles yet, routes to the empty state
  groupScore?: number;
  groupScoreLabel?: string;
  groupScoreStatus?: ScoreStatus;
  groupRepaymentRate?: string;
  monthsActive?: number;
  individualScore?: number;
  individualScoreLabel?: string;
  individualScoreStatus?: ScoreStatus;
  whatHelped?: string[];
  cyclesCompleted?: number;
  cyclesNeeded?: number;
  members?: Member[];
  groupTimeline?: TimelineEvent[];
  myTimeline?: TimelineEvent[];
  groupScoreHistory?: ScoreHistoryPoint[];
  myScoreHistory?: ScoreHistoryPoint[];
  estimatedLoanRange?: string;
};

export type QuickQuestion = string;
>>>>>>> e7fc8a23b4f9b31916e70e6a42439f233a9c7af6
