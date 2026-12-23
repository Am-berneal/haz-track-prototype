"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { getAgencies, getNearMisses, getReports } from "@/lib/apiClient";
import { Agency, HazardReport, NearMissReport, ReportStatus } from "@/lib/types";
import { useLanguage } from "@/lib/i18n/LanguageContext";

// Bengaluru bounding box covering this prototype's seed + fixture
// coordinates, with a small margin — there is no real tile-map integration
// here (no network map provider is wired up), so this renders an
// illustrative, styled coordinate plot rather than a live map. That's a
// named, deliberate scope choice, consistent with "Path to Real Use" in
// README.md, not a hidden limitation.
const BOUNDS = { minLat: 12.9427, maxLat: 12.9861, minLng: 77.5849, maxLng: 77.6258 };

function project(lat: number, lng: number) {
  const x = ((lng - BOUNDS.minLng) / (BOUNDS.maxLng - BOUNDS.minLng)) * 100;
  const y = ((BOUNDS.maxLat - lat) / (BOUNDS.maxLat - BOUNDS.minLat)) * 100;
  return { x: Math.min(96, Math.max(4, x)), y: Math.min(94, Math.max(6, y)) };
}

type PinKind = "reopened" | "in_progress" | "resolved" | "unconfirmed";

function kindOf(status: ReportStatus, reopenCount: number): PinKind {
  if (status === "reopened" || reopenCount > 0) return "reopened";
  if (status === "closed") return "resolved";
  if (status === "assigned" || status === "fix_submitted") return "in_progress";
  return "unconfirmed";
}

const PIN_COLOR: Record<PinKind, string> = {
  reopened: "#B91C1C",
  in_progress: "#B45309",
  resolved: "#15803D",
  unconfirmed: "#78716C",
};

export default function HazardMapPage() {
  const { t } = useLanguage();
  const [reports, setReports] = useState<HazardReport[]>([]);
  const [nearMisses, setNearMisses] = useState<NearMissReport[]>([]);
  const [agencies, setAgencies] = useState<Agency[]>([]);
  const [filter, setFilter] = useState<PinKind | "all">("all");
  const [showNearMisses, setShowNearMisses] = useState(true);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const [a, r, nm] = await Promise.all([getAgencies(), getReports(), getNearMisses()]);
      if (cancelled) return;
       
      setAgencies(a);
       
      setReports(r);
       
      setNearMisses(nm);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const agencyName = (id: string) => agencies.find((a) => a.id === id)?.name ?? id;

  const visibleReports = useMemo(
    () =>
      reports.filter((r) => filter === "all" || kindOf(r.status, r.reopenCount) === filter),
    [reports, filter]
  );

  const FILTERS: { key: PinKind | "all"; labelKey: Parameters<typeof t>[0] | null; label?: string }[] = [
    { key: "all", labelKey: null, label: "All" },
    { key: "reopened", labelKey: "mapLegendReopened" },
    { key: "in_progress", labelKey: "mapLegendInProgress" },
    { key: "resolved", labelKey: "mapLegendResolved" },
    { key: "unconfirmed", labelKey: "mapLegendUnconfirmed" },
  ];

  return (
    <main className="max-w-5xl mx-auto px-4 py-8 w-full animate-fade-up">
      <header className="mb-4">
        <h1 className="text-2xl font-semibold text-maroon-900">{t("mapHeading")}</h1>
        <p className="text-sm text-neutral-600 mt-1">{t("mapIntro")}</p>
      </header>

      <div className="flex flex-wrap items-center gap-2 mb-4">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`text-xs px-3 py-1.5 rounded-full border font-medium transition-all duration-150 hover:scale-105 active:scale-95 ${
              filter === f.key
                ? "bg-maroon-700 text-white border-maroon-700"
                : "bg-white text-neutral-700 border-neutral-300 hover:border-maroon-400"
            }`}
          >
            {f.labelKey ? t(f.labelKey) : f.label}
          </button>
        ))}
        <button
          onClick={() => setShowNearMisses((v) => !v)}
          className={`text-xs px-3 py-1.5 rounded-full border font-medium transition-all duration-150 hover:scale-105 active:scale-95 ${
            showNearMisses
              ? "bg-sky-800 text-white border-sky-800"
              : "bg-white text-neutral-500 border-neutral-300"
          }`}
        >
          {t("mapLegendNearMiss")}
        </button>
      </div>

      <div
        className="relative w-full rounded-2xl border border-neutral-200 overflow-hidden shadow-sm"
        style={{
          height: 420,
          backgroundColor: "#eef0ec",
          backgroundImage:
            "linear-gradient(rgba(120,113,108,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(120,113,108,0.12) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      >
        {visibleReports.map((r) => {
          const { x, y } = project(r.lat, r.lng);
          const kind = kindOf(r.status, r.reopenCount);
          return (
            <Link
              key={r.id}
              href={`/report/${r.id}`}
              onMouseEnter={() => setHovered(r.id)}
              onMouseLeave={() => setHovered(null)}
              className="absolute -translate-x-1/2 -translate-y-1/2 group"
              style={{ left: `${x}%`, top: `${y}%` }}
            >
              <motion.span
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                whileHover={{ scale: 1.35 }}
                transition={{ type: "spring", stiffness: 400, damping: 18 }}
                className="block h-4 w-4 rounded-full border-2 border-white shadow-md cursor-pointer"
                style={{ backgroundColor: PIN_COLOR[kind] }}
              />
              <AnimatePresence>
                {hovered === r.id && (
                  <motion.div
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="absolute left-1/2 -translate-x-1/2 top-5 whitespace-nowrap bg-neutral-900 text-white text-[11px] rounded px-2 py-1 z-10 shadow-lg"
                  >
                    {r.locationLabel} · {agencyName(r.agencyId)}
                  </motion.div>
                )}
              </AnimatePresence>
            </Link>
          );
        })}

        {showNearMisses &&
          nearMisses.map((nm) => {
            const { x, y } = project(nm.lat, nm.lng);
            return (
              <motion.span
                key={nm.id}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.85 }}
                whileHover={{ scale: 1.4, opacity: 1 }}
                transition={{ type: "spring", stiffness: 400, damping: 18 }}
                className="absolute -translate-x-1/2 -translate-y-1/2 h-2.5 w-2.5 rotate-45 border-2 border-white shadow"
                style={{ left: `${x}%`, top: `${y}%`, backgroundColor: "#1E40AF" }}
                title={nm.locationLabel}
              />
            );
          })}
      </div>

      <div className="flex flex-wrap gap-x-5 gap-y-1.5 mt-3 text-xs text-neutral-600">
        {(Object.keys(PIN_COLOR) as PinKind[]).map((k) => (
          <span key={k} className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: PIN_COLOR[k] }} />
            {t(
              k === "reopened"
                ? "mapLegendReopened"
                : k === "in_progress"
                ? "mapLegendInProgress"
                : k === "resolved"
                ? "mapLegendResolved"
                : "mapLegendUnconfirmed"
            )}
          </span>
        ))}
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rotate-45 bg-[#1E40AF] inline-block" />
          {t("mapLegendNearMiss")}
        </span>
      </div>

      <section className="mt-6">
        <h2 className="text-sm font-bold uppercase tracking-wide text-maroon-700 mb-2">
          {visibleReports.length} {t("mapViewReportsOnList")}
        </h2>
        <div className="grid gap-2 sm:grid-cols-2">
          {visibleReports.map((r, i) => (
            <motion.div
              key={r.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.02 }}
              className="hover-lift flex items-center justify-between gap-2 rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm"
            >
              <div className="min-w-0">
                <div className="font-medium truncate">{r.locationLabel}</div>
                <div className="text-xs text-neutral-500 truncate">{agencyName(r.agencyId)}</div>
              </div>
              <Link
                href={`/report/${r.id}`}
                className="shrink-0 text-xs font-semibold text-maroon-700 hover:text-maroon-900"
              >
                {t("mapViewReport")}
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
