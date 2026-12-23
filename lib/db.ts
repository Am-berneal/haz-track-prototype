import path from "node:path";
import fs from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { Agency, HazardReport, NearMissReport } from "./types";
import {
  assignReport,
  closeReport,
  createNearMissReport,
  createReport,
  reopenReport,
  submitFix,
} from "./logic";
import { AGENCIES, buildSeedNearMisses, buildSeedReports } from "./fixtures";

// Real backend, server-side only: a SQLite file database, reachable through
// the Next.js API routes under app/api/. This replaced the earlier
// localStorage-only prototype (see README "What changed" / DEVLOG.md) — data
// now lives on the server, survives a browser being closed, and is shared
// across every client that hits this server, not siloed per-browser.
//
// Uses Node's own built-in `node:sqlite` module (stable since Node 22.5,
// unflagged since 22.13/23.4) rather than a third-party native addon like
// better-sqlite3. That's a deliberate choice, not an afterthought: a native
// addon needs a platform-specific prebuilt binary or a working C++ toolchain
// (node-gyp + Visual Studio Build Tools on Windows) to install at all, which
// defeats the "runs anywhere with zero setup" point of picking something
// lightweight in the first place — and it's exactly what broke on first try
// here. `node:sqlite` ships inside Node itself, so there's nothing to compile
// on any platform. It does still print a one-time experimental-feature
// warning on startup; the API has been stable across the Node versions this
// was tested against (22.x locally, 24.x on the author's machine).
//
// Each report is stored as a single JSON blob keyed by id. The data model
// (lib/types.ts) is small and nested (history array), so one JSON column per
// row is simpler and exactly as queryable as this app needs — no join logic,
// no migration risk from a relational schema the prototype doesn't need yet.

export interface HazTrackDB {
  getAgencies(): Agency[];
  getReports(): HazardReport[];
  getReport(id: string): HazardReport | undefined;
  submitNewReport(input: {
    category: HazardReport["category"];
    description: string;
    lat: number;
    lng: number;
    locationLabel: string;
    photoUrl: string;
    agencyId: string;
    reporterId?: string;
  }): HazardReport;
  doAssign(id: string): HazardReport;
  doSubmitFix(id: string, fixPhotoUrl: string, note?: string): HazardReport;
  doClose(id: string): HazardReport;
  doReopen(id: string, reason: string): HazardReport;
  resetToSeed(): HazardReport[];
  getNearMisses(): NearMissReport[];
  submitNearMiss(input: {
    maneuver: NearMissReport["maneuver"];
    otherDescription?: string;
    vehicleType?: NearMissReport["vehicleType"];
    lat: number;
    lng: number;
    locationLabel: string;
    reporterId?: string;
  }): NearMissReport;
}

export function createDb(filePath: string): HazTrackDB {
  if (filePath !== ":memory:") {
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  }

  const sqlite = new DatabaseSync(filePath);
  sqlite.exec("PRAGMA journal_mode = WAL");
  sqlite.exec(`
    CREATE TABLE IF NOT EXISTS reports (
      id TEXT PRIMARY KEY,
      reported_at TEXT NOT NULL,
      data TEXT NOT NULL
    );
  `);
  sqlite.exec(`
    CREATE TABLE IF NOT EXISTS near_miss_reports (
      id TEXT PRIMARY KEY,
      reported_at TEXT NOT NULL,
      data TEXT NOT NULL
    );
  `);

  function readAll(): HazardReport[] {
    const rows = sqlite.prepare("SELECT data FROM reports").all() as { data: string }[];
    if (rows.length === 0) {
      const seeded = buildSeedReports();
      const insert = sqlite.prepare(
        "INSERT INTO reports (id, reported_at, data) VALUES (?, ?, ?)"
      );
      for (const r of seeded) insert.run(r.id, r.reportedAt, JSON.stringify(r));
      return seeded;
    }
    return rows.map((r) => JSON.parse(r.data) as HazardReport);
  }

  function writeOne(report: HazardReport) {
    sqlite
      .prepare(
        "INSERT INTO reports (id, reported_at, data) VALUES (?, ?, ?) " +
          "ON CONFLICT(id) DO UPDATE SET data = excluded.data"
      )
      .run(report.id, report.reportedAt, JSON.stringify(report));
  }

  function getOneOrThrow(id: string): HazardReport {
    const row = sqlite.prepare("SELECT data FROM reports WHERE id = ?").get(id) as
      | { data: string }
      | undefined;
    if (!row) throw new Error(`No such report: ${id}`);
    return JSON.parse(row.data) as HazardReport;
  }

  function mutateOne(id: string, fn: (r: HazardReport) => HazardReport): HazardReport {
    const current = getOneOrThrow(id);
    const updated = fn(current);
    writeOne(updated);
    return updated;
  }

  function readAllNearMisses(): NearMissReport[] {
    const rows = sqlite.prepare("SELECT data FROM near_miss_reports").all() as { data: string }[];
    if (rows.length === 0) {
      const seeded = buildSeedNearMisses();
      const insert = sqlite.prepare(
        "INSERT INTO near_miss_reports (id, reported_at, data) VALUES (?, ?, ?)"
      );
      for (const nm of seeded) insert.run(nm.id, nm.reportedAt, JSON.stringify(nm));
      return seeded;
    }
    return rows.map((r) => JSON.parse(r.data) as NearMissReport);
  }

  return {
    getAgencies() {
      return AGENCIES;
    },
    getReports() {
      return readAll().sort((a, b) => (a.reportedAt < b.reportedAt ? 1 : -1));
    },
    getReport(id) {
      return readAll().find((r) => r.id === id);
    },
    submitNewReport(input) {
      readAll(); // ensure seeded
      const report = createReport(input);
      writeOne(report);
      return report;
    },
    doAssign(id) {
      return mutateOne(id, (r) => assignReport(r));
    },
    doSubmitFix(id, fixPhotoUrl, note) {
      return mutateOne(id, (r) => submitFix(r, fixPhotoUrl, note));
    },
    doClose(id) {
      return mutateOne(id, (r) => closeReport(r));
    },
    doReopen(id, reason) {
      return mutateOne(id, (r) => reopenReport(r, reason));
    },
    resetToSeed() {
      sqlite.exec("DELETE FROM reports");
      sqlite.exec("DELETE FROM near_miss_reports");
      return readAll();
    },
    getNearMisses() {
      return readAllNearMisses().sort((a, b) => (a.reportedAt < b.reportedAt ? 1 : -1));
    },
    submitNearMiss(input) {
      readAllNearMisses(); // ensure seeded
      const nearMiss = createNearMissReport(input);
      sqlite
        .prepare("INSERT INTO near_miss_reports (id, reported_at, data) VALUES (?, ?, ?)")
        .run(nearMiss.id, nearMiss.reportedAt, JSON.stringify(nearMiss));
      return nearMiss;
    },
  };
}

const DB_PATH = process.env.HAZ_TRACK_DB_PATH ?? path.join(process.cwd(), "data", "haz-track.db");

// One shared connection per server process (Next.js dev-mode hot-reload can
// re-execute this module; globalThis caches the instance across reloads so
// the WAL file isn't reopened repeatedly).
const globalForDb = globalThis as unknown as { __hazTrackDb?: HazTrackDB };

export const db: HazTrackDB = globalForDb.__hazTrackDb ?? createDb(DB_PATH);
if (process.env.NODE_ENV !== "production") globalForDb.__hazTrackDb = db;
