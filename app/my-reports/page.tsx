"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { getOrCreateReporterId } from "@/lib/anonId";
import { getNearMisses, getReports } from "@/lib/apiClient";
import { HazardReport, NearMissReport } from "@/lib/types";
import { ReportCard } from "@/components/ReportCard";
import { getAgencies } from "@/lib/apiClient";
import { Agency } from "@/lib/types";
import { useLanguage } from "@/lib/i18n/LanguageContext";

const MANEUVER_LABELS: Record<string, string> = {
  unsafe_overtake: "Unsafe overtake / too close",
  no_space_at_junction: "No space given at a junction",
  ran_crossing: "Ran a crossing while I was in it",
  other: "Other",
};

export default function MyReportsPage() {
  const { t } = useLanguage();
  const [reporterId, setReporterId] = useState("");
  const [reports, setReports] = useState<HazardReport[]>([]);
  const [nearMisses, setNearMisses] = useState<NearMissReport[]>([]);
  const [agencies, setAgencies] = useState<Agency[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const id = getOrCreateReporterId();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReporterId(id);
    let cancelled = false;
    (async () => {
      const [a, r, nm] = await Promise.all([getAgencies(), getReports(), getNearMisses()]);
      if (cancelled) return;
       
      setAgencies(a);
       
      setReports(r);
       
      setNearMisses(nm);
       
      setLoaded(true);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const myReports = useMemo(
    () => (reporterId ? reports.filter((r) => r.reporterId === reporterId) : []),
    [reports, reporterId]
  );
  const myNearMisses = useMemo(
    () => (reporterId ? nearMisses.filter((nm) => nm.reporterId === reporterId) : []),
    [nearMisses, reporterId]
  );
  const agencyName = (id: string) => agencies.find((a) => a.id === id)?.name ?? id;

  const total = myReports.length + myNearMisses.length;
  const empty = loaded && total === 0;

  return (
    <main className="max-w-4xl mx-auto px-4 py-8 w-full animate-fade-up">
      <header className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-maroon-900">
          {t("myReportsHeading")} {loaded && <span className="text-neutral-400 font-normal text-lg">({total})</span>}
        </h1>
      </header>

      <p className="text-xs text-neutral-500 mb-6 max-w-2xl">{t("myReportsIdentityNote")}</p>

      {empty ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-16 border border-dashed border-neutral-300 rounded-2xl"
        >
          <p className="text-neutral-500 mb-4">{t("myReportsEmpty")}</p>
          <Link
            href="/report/new"
            className="inline-block px-5 py-2.5 bg-maroon-700 text-white rounded-md text-sm font-semibold hover:bg-maroon-800 shadow transition-transform hover:scale-105 active:scale-95"
          >
            {t("myReportsEmptyCta")}
          </Link>
        </motion.div>
      ) : (
        <div className="space-y-8">
          {myReports.length > 0 && (
            <section>
              <h2 className="text-sm font-bold uppercase tracking-wide text-maroon-700 mb-3">
                {t("myReportsHazardsHeading")} ({myReports.length})
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {myReports.map((r, i) => (
                  <motion.div
                    key={r.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.03 }}
                  >
                    <ReportCard report={r} agencyName={agencyName(r.agencyId)} />
                  </motion.div>
                ))}
              </div>
            </section>
          )}

          {myNearMisses.length > 0 && (
            <section>
              <h2 className="text-sm font-bold uppercase tracking-wide text-sky-800 mb-3">
                {t("myReportsNearMissesHeading")} ({myNearMisses.length})
              </h2>
              <div className="grid gap-2 sm:grid-cols-2">
                {myNearMisses.map((nm, i) => (
                  <motion.div
                    key={nm.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.03 }}
                    className="hover-lift rounded-lg border border-sky-100 bg-sky-50/50 px-4 py-3 text-sm"
                  >
                    <div className="font-medium text-sky-900">
                      {MANEUVER_LABELS[nm.maneuver] ?? nm.maneuver}
                    </div>
                    <div className="text-xs text-neutral-500 mt-0.5">{nm.locationLabel}</div>
                  </motion.div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </main>
  );
}
