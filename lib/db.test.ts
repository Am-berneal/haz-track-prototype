import { beforeEach, describe, expect, it } from "vitest";
import { createDb, HazTrackDB } from "./db";

// Each test gets its own fresh in-memory SQLite database (":memory:"),
// isolated from the real data/haz-track.db file and from every other test.
let db: HazTrackDB;

beforeEach(() => {
  db = createDb(":memory:");
});

describe("HazTrackDB (SQLite-backed)", () => {
  it("seeds the database with fixture reports on first read", () => {
    const reports = db.getReports();
    expect(reports.length).toBeGreaterThan(0);
  });

  it("persists a newly submitted report and can read it back", () => {
    const created = db.submitNewReport({
      category: "damaged_road",
      description: "Deep pothole outside the school gate",
      lat: 12.9,
      lng: 77.6,
      locationLabel: "Test Road",
      photoUrl: "data:image/png;base64,abc",
      agencyId: "AG-BBMP-ENG-1",
    });

    const fetched = db.getReport(created.id);
    expect(fetched).toBeDefined();
    expect(fetched?.description).toBe("Deep pothole outside the school gate");
    expect(fetched?.status).toBe("reported");
  });

  it("runs the full assign -> fix -> close -> reopen lifecycle and persists each step", () => {
    const created = db.submitNewReport({
      category: "no_streetlight",
      description: "Dark underpass",
      lat: 12.9,
      lng: 77.6,
      locationLabel: "Underpass Rd",
      photoUrl: "data:image/png;base64,abc",
      agencyId: "AG-BBMP-ENG-1",
    });

    db.doAssign(created.id);
    db.doSubmitFix(created.id, "data:image/png;base64,fixed", "Replaced the bulb");
    const closed = db.doClose(created.id);
    expect(closed.status).toBe("closed");

    const reopened = db.doReopen(created.id, "Still dark at night");
    expect(reopened.status).toBe("reopened");
    expect(reopened.reopenCount).toBe(1);

    // Confirm it was actually written to the database, not just returned
    // in-memory — re-read it fresh.
    const persisted = db.getReport(created.id);
    expect(persisted?.status).toBe("reopened");
    expect(persisted?.reopenCount).toBe(1);
    expect(persisted?.history.length).toBe(5); // reported, assigned, fix_submitted, closed, reopened
  });

  it("rejects an illegal transition the same way the pure logic layer does", () => {
    const created = db.submitNewReport({
      category: "missing_footpath",
      description: "No footpath",
      lat: 12.9,
      lng: 77.6,
      locationLabel: "Main Rd",
      photoUrl: "data:image/png;base64,abc",
      agencyId: "AG-PWD-1",
    });

    // Cannot close a report that was never assigned or fixed.
    expect(() => db.doClose(created.id)).toThrow();
  });

  it("throws a clear error for an id that does not exist", () => {
    expect(() => db.doAssign("HAZ-does-not-exist")).toThrow(/No such report/);
  });

  it("resetToSeed clears real data and reseeds", () => {
    db.submitNewReport({
      category: "blocked_crossing",
      description: "temp",
      lat: 1,
      lng: 1,
      locationLabel: "temp",
      photoUrl: "x",
      agencyId: "AG-TRAFFIC-1",
    });
    const before = db.getReports().length;
    const reseeded = db.resetToSeed();
    expect(reseeded.length).toBeLessThan(before);
    expect(db.getReports().length).toBe(reseeded.length);
  });
});

describe("HazTrackDB near-miss reports", () => {
  it("seeds near-miss reports independently of hazard reports", () => {
    const nearMisses = db.getNearMisses();
    expect(nearMisses.length).toBeGreaterThan(0);
    // Prefixes must never collide between the two report types.
    expect(nearMisses.every((nm) => nm.id.startsWith("NM-"))).toBe(true);
  });

  it("persists a newly submitted near-miss and can read it back", () => {
    const created = db.submitNearMiss({
      maneuver: "unsafe_overtake",
      vehicleType: "truck",
      lat: 1,
      lng: 1,
      locationLabel: "Test Rd",
    });
    const all = db.getNearMisses();
    expect(all.find((nm) => nm.id === created.id)).toBeDefined();
  });

  it("rejects an 'other' near-miss with no description, same as the pure logic layer", () => {
    expect(() =>
      db.submitNearMiss({ maneuver: "other", lat: 1, lng: 1, locationLabel: "Test Rd" })
    ).toThrow(/description/i);
  });

  it("resetToSeed also clears and reseeds near-miss reports", () => {
    db.submitNearMiss({ maneuver: "ran_crossing", lat: 1, lng: 1, locationLabel: "temp" });
    const before = db.getNearMisses().length;
    db.resetToSeed();
    const after = db.getNearMisses().length;
    expect(after).toBeLessThan(before);
  });
});
