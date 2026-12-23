import {
  Agency,
  AgencyStats,
  HazardCategory,
  HazardReport,
  NearMissManeuver,
  NearMissReport,
  NearMissVehicleType,
  ReportStatus,
} from "./types";

export class InvalidTransitionError extends Error {
  constructor(from: ReportStatus, to: ReportStatus) {
    super(`Cannot move report from "${from}" to "${to}"`);
    this.name = "InvalidTransitionError";
  }
}

const ALLOWED_TRANSITIONS: Record<ReportStatus, ReportStatus[]> = {
  reported: ["assigned"],
  assigned: ["fix_submitted"],
  fix_submitted: ["closed"],
  closed: ["reopened"],
  reopened: ["assigned"],
};

function assertTransition(from: ReportStatus, to: ReportStatus) {
  if (!ALLOWED_TRANSITIONS[from].includes(to)) {
    throw new InvalidTransitionError(from, to);
  }
}

let idCounter = 0;
export function resetIdCounter(start = 0) {
  idCounter = start;
}
function nextId(prefix: string) {
  idCounter += 1;
  return `${prefix}-${idCounter}`;
}

export function createReport(input: {
  category: HazardCategory;
  description: string;
  lat: number;
  lng: number;
  locationLabel: string;
  photoUrl: string;
  agencyId: string;
  reporterId?: string;
  now?: string;
}): HazardReport {
  const now = input.now ?? new Date().toISOString();
  return {
    id: nextId("HAZ"),
    category: input.category,
    description: input.description,
    lat: input.lat,
    lng: input.lng,
    locationLabel: input.locationLabel,
    photoUrl: input.photoUrl,
    reportedAt: now,
    agencyId: input.agencyId,
    status: "reported",
    history: [{ status: "reported", at: now }],
    reopenCount: 0,
    reporterId: input.reporterId,
  };
}

// A near-miss has no status workflow and no fix to verify — see
// NearMissReport in lib/types.ts for why that's a deliberate, named
// limitation rather than a missing feature.
export function createNearMissReport(input: {
  maneuver: NearMissManeuver;
  otherDescription?: string;
  vehicleType?: NearMissVehicleType;
  lat: number;
  lng: number;
  locationLabel: string;
  reporterId?: string;
  now?: string;
}): NearMissReport {
  if (input.maneuver === "other" && !input.otherDescription?.trim()) {
    throw new Error('"Other" near-misses need a short description of what happened');
  }
  const now = input.now ?? new Date().toISOString();
  return {
    id: nextId("NM"),
    maneuver: input.maneuver,
    otherDescription: input.otherDescription,
    vehicleType: input.vehicleType,
    lat: input.lat,
    lng: input.lng,
    locationLabel: input.locationLabel,
    reportedAt: now,
    reporterId: input.reporterId,
  };
}

export function assignReport(report: HazardReport, now = new Date().toISOString()): HazardReport {
  assertTransition(report.status, "assigned");
  return {
    ...report,
    status: "assigned",
    history: [...report.history, { status: "assigned", at: now }],
  };
}

export function submitFix(
  report: HazardReport,
  fixPhotoUrl: string,
  note?: string,
  now = new Date().toISOString()
): HazardReport {
  assertTransition(report.status, "fix_submitted");
  if (!fixPhotoUrl) {
    throw new Error("A fix cannot be submitted without proof-of-fix photo");
  }
  return {
    ...report,
    status: "fix_submitted",
    history: [...report.history, { status: "fix_submitted", at: now, photoUrl: fixPhotoUrl, note }],
  };
}

export function closeReport(report: HazardReport, now = new Date().toISOString()): HazardReport {
  assertTransition(report.status, "closed");
  return {
    ...report,
    status: "closed",
    history: [...report.history, { status: "closed", at: now }],
  };
}

// The core mechanism: reopening is public, cumulative, and never erased.
// This is the one behaviour that neither FixMyStreet, Road Mitra, nor
// Sahaaya's "double escalation" feature had: a closed-but-unfixed report
// leaves a permanent, visible mark against the responsible agency.
export function reopenReport(
  report: HazardReport,
  reason: string,
  now = new Date().toISOString()
): HazardReport {
  assertTransition(report.status, "reopened");
  if (!reason.trim()) {
    throw new Error("A reopen requires a reason");
  }
  return {
    ...report,
    status: "reopened",
    reopenCount: report.reopenCount + 1,
    history: [...report.history, { status: "reopened", at: now, note: reason }],
  };
}

export function computeAgencyStats(reports: HazardReport[], agencies: Agency[]): AgencyStats[] {
  return agencies.map((agency) => {
    const agencyReports = reports.filter((r) => r.agencyId === agency.id);
    return {
      agencyId: agency.id,
      agencyName: agency.name,
      totalReports: agencyReports.length,
      closedReports: agencyReports.filter((r) => r.status === "closed").length,
      totalReopens: agencyReports.reduce((sum, r) => sum + r.reopenCount, 0),
      reportsReopenedTwicePlus: agencyReports.filter((r) => r.reopenCount >= 2).length,
    };
  });
}
