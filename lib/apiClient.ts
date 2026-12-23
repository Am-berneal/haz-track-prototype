"use client";

import {
  Agency,
  HazardCategory,
  HazardReport,
  NearMissManeuver,
  NearMissReport,
  NearMissVehicleType,
} from "./types";

// Client-side fetch wrapper around the real backend (app/api/reports/*),
// which persists to a server-side SQLite file (lib/db.ts) — not
// localStorage. Every function here talks to the server over HTTP, so data
// is shared across every browser/device hitting this server, and survives a
// tab being closed. See README "What changed" for the earlier,
// localStorage-only version this replaced.

async function handle<T>(res: Response): Promise<T> {
  if (!res.ok) {
    let message = `Request failed: ${res.status}`;
    try {
      const body = (await res.json()) as { error?: string };
      if (body?.error) message = body.error;
    } catch {
      // response had no JSON body; keep the generic message
    }
    throw new Error(message);
  }
  return res.json() as Promise<T>;
}

export async function getAgencies(): Promise<Agency[]> {
  const res = await fetch("/api/agencies");
  return handle<Agency[]>(res);
}

export async function getReports(): Promise<HazardReport[]> {
  const res = await fetch("/api/reports", { cache: "no-store" });
  return handle<HazardReport[]>(res);
}

export async function getReport(id: string): Promise<HazardReport | undefined> {
  const res = await fetch(`/api/reports/${id}`, { cache: "no-store" });
  if (res.status === 404) return undefined;
  return handle<HazardReport>(res);
}

export async function submitNewReport(input: {
  category: HazardCategory;
  description: string;
  lat: number;
  lng: number;
  locationLabel: string;
  photoUrl: string;
  agencyId: string;
  reporterId?: string;
}): Promise<HazardReport> {
  const res = await fetch("/api/reports", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  return handle<HazardReport>(res);
}

export async function getNearMisses(): Promise<NearMissReport[]> {
  const res = await fetch("/api/near-misses", { cache: "no-store" });
  return handle<NearMissReport[]>(res);
}

export async function submitNearMiss(input: {
  maneuver: NearMissManeuver;
  otherDescription?: string;
  vehicleType?: NearMissVehicleType;
  lat: number;
  lng: number;
  locationLabel: string;
  reporterId?: string;
}): Promise<NearMissReport> {
  const res = await fetch("/api/near-misses", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  return handle<NearMissReport>(res);
}

export async function resetDemoData(): Promise<void> {
  const res = await fetch("/api/admin/reset", { method: "POST" });
  await handle<unknown>(res);
}

async function postAction(id: string, body: object): Promise<HazardReport> {
  const res = await fetch(`/api/reports/${id}/action`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return handle<HazardReport>(res);
}

export function doAssign(id: string): Promise<HazardReport> {
  return postAction(id, { action: "assign" });
}

export function doSubmitFix(id: string, fixPhotoUrl: string, note?: string): Promise<HazardReport> {
  return postAction(id, { action: "submitFix", fixPhotoUrl, note });
}

export function doClose(id: string): Promise<HazardReport> {
  return postAction(id, { action: "close" });
}

export function doReopen(id: string, reason: string): Promise<HazardReport> {
  return postAction(id, { action: "reopen", reason });
}
