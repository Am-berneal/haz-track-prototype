"use client";

import { Agency, HazardCategory, HazardReport } from "./types";
import {
  assignReport,
  closeReport,
  createReport,
  reopenReport,
  submitFix,
} from "./logic";
import { AGENCIES, buildSeedReports } from "./fixtures";

// Deliberate scope choice (see README "What this is / isn't"): this is a
// client-only store backed by localStorage, seeded from realistic fixture
// data. It demonstrates the full workflow and the accountability mechanic
// end-to-end without requiring any backend account/signup, which keeps the
// prototype runnable by anyone with zero setup. A real deployment would
// swap this module for a server + database (see README "Path to real use"),
// the surrounding app code would not need to change.

const STORAGE_KEY = "road-safety-tracker/reports/v1";

function readAll(): HazardReport[] {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    const seeded = buildSeedReports();
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
    return seeded;
  }
  try {
    return JSON.parse(raw) as HazardReport[];
  } catch {
    const seeded = buildSeedReports();
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
    return seeded;
  }
}

function writeAll(reports: HazardReport[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(reports));
}

export function getAgencies(): Agency[] {
  return AGENCIES;
}

export function getReports(): HazardReport[] {
  return readAll().sort((a, b) => (a.reportedAt < b.reportedAt ? 1 : -1));
}

export function getReport(id: string): HazardReport | undefined {
  return readAll().find((r) => r.id === id);
}

function mutateOne(id: string, fn: (r: HazardReport) => HazardReport): HazardReport {
  const all = readAll();
  const idx = all.findIndex((r) => r.id === id);
  if (idx === -1) throw new Error(`No such report: ${id}`);
  const updated = fn(all[idx]);
  all[idx] = updated;
  writeAll(all);
  return updated;
}

export function submitNewReport(input: {
  category: HazardCategory;
  description: string;
  lat: number;
  lng: number;
  locationLabel: string;
  photoUrl: string;
  agencyId: string;
}): HazardReport {
  const report = createReport(input);
  const all = readAll();
  all.unshift(report);
  writeAll(all);
  return report;
}

export function doAssign(id: string) {
  return mutateOne(id, (r) => assignReport(r));
}

export function doSubmitFix(id: string, fixPhotoUrl: string, note?: string) {
  return mutateOne(id, (r) => submitFix(r, fixPhotoUrl, note));
}

export function doClose(id: string) {
  return mutateOne(id, (r) => closeReport(r));
}

export function doReopen(id: string, reason: string) {
  return mutateOne(id, (r) => reopenReport(r, reason));
}

export function resetToSeed() {
  const seeded = buildSeedReports();
  writeAll(seeded);
  return seeded;
}
