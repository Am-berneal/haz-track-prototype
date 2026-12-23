import path from "node:path";
import fs from "node:fs";
import Database from "better-sqlite3";
import { Agency, HazardReport } from "./types";
import {
  assignReport,
  closeReport,
  createReport,
  reopenReport,
  submitFix,
} from "./logic";
import { AGENCIES, buildSeedReports } from "./fixtures";

// Real backend, server-side only: a SQLite file database, reachable through
// the Next.js API routes under app/api/. This replaced the earlier
// localStorage-only prototype (see README "What changed" / DEVLOG.md) — data
// now lives on the server, survives a browser being closed, and is shared
// across every client that hits this server, not siloed per-browser.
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
  }): HazardReport;
  doAssign(id: string): HazardReport;
  doSubmitFix(id: string, fixPhotoUrl: string, note?: string): HazardReport;
  doClose(id: string): HazardReport;
  doReopen(id: string, reason: string): HazardReport;
  resetToSeed(): HazardReport[];
}

export function createDb(filePath: string): HazTrackDB {
  if (filePath !== ":memory:") {
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  }

  const sqlite = new Database(filePath);
  sqlite.pragma("journal_mode = WAL");
  sqlite.exec(`
    CREATE TABLE IF NOT EXISTS reports (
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
      const insertMany = sqlite.transaction((reports: HazardReport[]) => {
        for (const r of reports) insert.run(r.id, r.reportedAt, JSON.stringify(r));
      });
      insertMany(seeded);
      return seeded;
    }
    return rows.map((r) => JSON.parse(r.data) as HazardReport);
  }

  function writeOne(report: HazardReport) {
    sqlite
      .prepare(
        "INSERT INTO reports (id, reported_at, data) VALUES (@id, @reportedAt, @data) " +
          "ON CONFLICT(id) DO UPDATE SET data = @data"
      )
      .run({ id: report.id, reportedAt: report.reportedAt, data: JSON.stringify(report) });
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
      return readAll();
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
