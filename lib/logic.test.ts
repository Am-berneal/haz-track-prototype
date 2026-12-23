import { describe, it, expect, beforeEach } from "vitest";
import {
  assignReport,
  closeReport,
  computeAgencyStats,
  createNearMissReport,
  createReport,
  InvalidTransitionError,
  reopenReport,
  resetIdCounter,
  submitFix,
} from "./logic";
import { AGENCIES, buildSeedNearMisses, buildSeedReports } from "./fixtures";

const baseInput = {
  category: "missing_footpath" as const,
  description: "No footpath for 300m near a school.",
  lat: 12.97,
  lng: 77.59,
  locationLabel: "Test Rd",
  photoUrl: "/fixtures/hazard-placeholder.svg",
  agencyId: "AG-PWD-1",
};

beforeEach(() => {
  resetIdCounter(0);
});

describe("createReport", () => {
  it("starts a new report in 'reported' status with a single history entry", () => {
    const report = createReport(baseInput);
    expect(report.status).toBe("reported");
    expect(report.history).toHaveLength(1);
    expect(report.history[0].status).toBe("reported");
    expect(report.reopenCount).toBe(0);
  });

  it("assigns unique, stable ids", () => {
    const a = createReport(baseInput);
    const b = createReport(baseInput);
    expect(a.id).not.toBe(b.id);
  });
});

describe("status workflow", () => {
  it("walks reported -> assigned -> fix_submitted -> closed", () => {
    let report = createReport(baseInput);
    report = assignReport(report);
    expect(report.status).toBe("assigned");

    report = submitFix(report, "/fixtures/fix-placeholder.svg", "Footpath laid.");
    expect(report.status).toBe("fix_submitted");
    expect(report.history.at(-1)?.photoUrl).toBe("/fixtures/fix-placeholder.svg");

    report = closeReport(report);
    expect(report.status).toBe("closed");
  });

  it("refuses to submit a fix without a proof-of-fix photo", () => {
    let report = createReport(baseInput);
    report = assignReport(report);
    expect(() => submitFix(report, "")).toThrow(/proof-of-fix/);
  });

  it("refuses illegal transitions, e.g. closing a report that was never assigned", () => {
    const report = createReport(baseInput);
    expect(() => closeReport(report)).toThrow(InvalidTransitionError);
  });

  it("refuses to skip straight from 'reported' to 'fix_submitted'", () => {
    const report = createReport(baseInput);
    expect(() => submitFix(report, "/x.jpg")).toThrow(InvalidTransitionError);
  });
});

describe("reopenReport — the core accountability mechanism", () => {
  it("increments reopenCount and requires a reason", () => {
    let report = createReport(baseInput);
    report = assignReport(report);
    report = submitFix(report, "/fix.jpg");
    report = closeReport(report);

    expect(report.reopenCount).toBe(0);

    report = reopenReport(report, "Hazard still present, photo attached.");
    expect(report.status).toBe("reopened");
    expect(report.reopenCount).toBe(1);
  });

  it("rejects a reopen with no reason given", () => {
    let report = createReport(baseInput);
    report = assignReport(report);
    report = submitFix(report, "/fix.jpg");
    report = closeReport(report);
    expect(() => reopenReport(report, "")).toThrow(/reason/);
  });

  it("accumulates reopenCount across repeated close/reopen cycles and never resets it", () => {
    let report = createReport(baseInput);
    for (let i = 0; i < 3; i++) {
      report = assignReport(report);
      report = submitFix(report, "/fix.jpg");
      report = closeReport(report);
      report = reopenReport(report, `Still not fixed, attempt ${i + 1}`);
    }
    expect(report.reopenCount).toBe(3);
    // the full history is preserved, not overwritten
    const reopenEvents = report.history.filter((h) => h.status === "reopened");
    expect(reopenEvents).toHaveLength(3);
  });

  it("cannot reopen a report that was never closed", () => {
    const report = createReport(baseInput);
    expect(() => reopenReport(report, "no basis")).toThrow(InvalidTransitionError);
  });
});

describe("computeAgencyStats", () => {
  it("surfaces the agency with a repeatedly-reopened report distinctly from a clean one", () => {
    const reports = buildSeedReports();
    const stats = computeAgencyStats(reports, AGENCIES);

    const engWard47 = stats.find((s) => s.agencyId === "AG-BBMP-ENG-2");
    const engWard12 = stats.find((s) => s.agencyId === "AG-BBMP-ENG-1");

    // Ward 47's streetlight report was reopened twice -- this is the
    // exact signal the whole project exists to surface.
    expect(engWard47?.totalReopens).toBe(2);
    expect(engWard47?.reportsReopenedTwicePlus).toBe(1);

    // Ward 12's pothole report was fixed cleanly first time.
    expect(engWard12?.totalReopens).toBe(0);
    expect(engWard12?.closedReports).toBe(1);
  });

  it("produces one stats row per agency even with zero reports", () => {
    const stats = computeAgencyStats([], AGENCIES);
    expect(stats).toHaveLength(AGENCIES.length);
    expect(stats.every((s) => s.totalReports === 0)).toBe(true);
  });
});

describe("buildSeedReports fixture integrity", () => {
  it("produces reports whose status matches their own history's last entry", () => {
    const reports = buildSeedReports();
    for (const r of reports) {
      expect(r.history.at(-1)?.status).toBe(r.status);
    }
  });

  it("every fix_submitted or later event in history carries a photo where required", () => {
    const reports = buildSeedReports();
    for (const r of reports) {
      const fixEvents = r.history.filter((h) => h.status === "fix_submitted");
      for (const ev of fixEvents) {
        expect(ev.photoUrl).toBeTruthy();
      }
    }
  });
});

describe("createNearMissReport", () => {
  beforeEach(() => resetIdCounter());

  it("creates a near-miss with no status workflow and no photo field at all", () => {
    const nm = createNearMissReport({
      maneuver: "unsafe_overtake",
      vehicleType: "bus",
      lat: 1,
      lng: 1,
      locationLabel: "Test Rd",
    });
    expect(nm.id).toMatch(/^NM-/);
    expect(nm.maneuver).toBe("unsafe_overtake");
    expect(nm).not.toHaveProperty("status");
    expect(nm).not.toHaveProperty("photoUrl");
  });

  it("requires a description when the maneuver is 'other'", () => {
    expect(() =>
      createNearMissReport({ maneuver: "other", lat: 1, lng: 1, locationLabel: "Test Rd" })
    ).toThrow(/description/i);
  });

  it("accepts 'other' once a description is given", () => {
    const nm = createNearMissReport({
      maneuver: "other",
      otherDescription: "Auto reversed without looking",
      lat: 1,
      lng: 1,
      locationLabel: "Test Rd",
    });
    expect(nm.otherDescription).toBe("Auto reversed without looking");
  });

  it("assigns unique ids independent of hazard-report ids", () => {
    const a = createNearMissReport({ maneuver: "ran_crossing", lat: 1, lng: 1, locationLabel: "x" });
    const b = createNearMissReport({ maneuver: "ran_crossing", lat: 1, lng: 1, locationLabel: "x" });
    expect(a.id).not.toBe(b.id);
  });
});

describe("buildSeedNearMisses fixture integrity", () => {
  it("produces at least one near-miss clustered at a location that also has a hazard report, for a non-empty map/leaderboard demo", () => {
    const nearMisses = buildSeedNearMisses();
    const hazards = buildSeedReports();
    expect(nearMisses.length).toBeGreaterThan(0);
    const sharedLocation = nearMisses.some((nm) =>
      hazards.some((h) => h.locationLabel === nm.locationLabel)
    );
    expect(sharedLocation).toBe(true);
  });

  it("every 'other' near-miss carries a description", () => {
    for (const nm of buildSeedNearMisses()) {
      if (nm.maneuver === "other") expect(nm.otherDescription).toBeTruthy();
    }
  });
});
