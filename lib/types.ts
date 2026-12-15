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
