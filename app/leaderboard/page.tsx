"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { getAgencies, getReports } from "@/lib/apiClient";
import { computeAgencyStats } from "@/lib/logic";
import { Agency, HazardReport } from "@/lib/types";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export default function LeaderboardPage() {
  const { t } = useLanguage();
  const [reports, setReports] = useState<HazardReport[]>([]);
  const [agencies, setAgencies] = useState<Agency[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const [fetchedAgencies, fetchedReports] = await Promise.all([getAgencies(), getReports()]);
      if (cancelled) return;
       
      setAgencies(fetchedAgencies);
       
      setReports(fetchedReports);
       
      setLoaded(true);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const ranked = useMemo(() => {
    const stats = computeAgencyStats(reports, agencies);
    return [...stats].sort((a, b) => b.totalReopens - a.totalReopens);
  }, [reports, agencies]);

  const worst = ranked[0]?.totalReopens ?? 0;

  return (
    <main className="max-w-4xl mx-auto px-4 py-8 w-full animate-fade-up">
      <header className="mb-6">
        <h1 className="text-2xl font-semibold text-maroon-900">{t("leaderboardHeading")}</h1>
        <p className="text-sm text-neutral-600 mt-1 max-w-2xl">{t("leaderboardIntro")}</p>
      </header>

      <div className="hidden sm:grid grid-cols-[2.5rem_1fr_7rem_9rem_9rem] gap-3 px-4 py-2 text-[11px] font-bold uppercase tracking-wide text-neutral-400">
        <span />
        <span>Agency</span>
        <span className="text-right">{t("leaderboardColTotalReports")}</span>
        <span className="text-right">{t("leaderboardColReopenedTwicePlus")}</span>
        <span className="text-right">{t("leaderboardColTotalDisputed")}</span>
      </div>

      <div className="space-y-2">
        {ranked.map((s, i) => {
          const dominant = worst > 0 && s.totalReopens === worst;
          return (
            <motion.div
              key={s.agencyId}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: i * 0.04, ease: [0.2, 0, 0, 1] }}
              className={`hover-lift grid grid-cols-[2.5rem_1fr_auto] sm:grid-cols-[2.5rem_1fr_7rem_9rem_9rem] items-center gap-2 sm:gap-3 rounded-xl border px-4 py-3 bg-white ${
                dominant
                  ? "border-maroon-300 bg-maroon-50/60 shadow-sm"
                  : "border-neutral-200"
              }`}
            >
              <div
                className={`h-7 w-7 rounded-full flex items-center justify-center text-xs font-bold ${
                  i === 0
                    ? "bg-maroon-700 text-white"
                    : "bg-neutral-100 text-neutral-500 border border-neutral-200"
                }`}
              >
                {i + 1}
              </div>
              <div className="min-w-0">
                <div className="font-semibold text-sm truncate">{s.agencyName}</div>
                <div className="text-xs text-neutral-500">{s.totalReports} reports</div>
              </div>
              <div className="hidden sm:block text-right text-sm text-neutral-700 tabular-nums">
                {s.totalReports}
              </div>
              <div className="hidden sm:block text-right text-sm text-neutral-700 tabular-nums">
                {s.reportsReopenedTwicePlus}
              </div>
              <div className="text-right">
                <span
                  className={`text-xl font-extrabold tabular-nums ${
                    s.totalReopens > 0 ? "text-maroon-700" : "text-neutral-300"
                  }`}
                >
                  {s.totalReopens}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {loaded && ranked.length === 0 && (
        <p className="text-sm text-neutral-500 mt-6">No agencies yet.</p>
      )}
    </main>
  );
}
