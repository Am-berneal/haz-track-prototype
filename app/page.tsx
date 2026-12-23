"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getAgencies, getReports } from "@/lib/apiClient";
import { computeAgencyStats } from "@/lib/logic";
import { Agency, HazardReport, ReportStatus } from "@/lib/types";
import { ReportCard } from "@/components/ReportCard";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { TranslationKey } from "@/lib/i18n/translations";

const STATUS_FILTER_KEYS: { key: ReportStatus | "all"; labelKey: TranslationKey }[] = [
  { key: "all", labelKey: "statusAll" },
  { key: "reported", labelKey: "statusReported" },
  { key: "assigned", labelKey: "statusAssigned" },
  { key: "fix_submitted", labelKey: "statusFixSubmitted" },
  { key: "closed", labelKey: "statusClosed" },
  { key: "reopened", labelKey: "statusReopened" },
];

export default function DashboardPage() {
  const { t } = useLanguage();
  const [reports, setReports] = useState<HazardReport[]>([]);
  const [agencies, setAgencies] = useState<Agency[]>([]);
  const [filter, setFilter] = useState<ReportStatus | "all">("all");

  useEffect(() => {
    // Bootstrapping client state from the real backend (app/api/*, backed by
    // a server-side SQLite file — see lib/db.ts) on mount. This is the
    // documented exception to "don't setState in effects", not an
    // accidental cascade.
    let cancelled = false;
    (async () => {
      const [fetchedAgencies, fetchedReports] = await Promise.all([getAgencies(), getReports()]);
      if (cancelled) return;
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setAgencies(fetchedAgencies);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setReports(fetchedReports);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const stats = useMemo(() => computeAgencyStats(reports, agencies), [reports, agencies]);
  const agencyName = (id: string) => agencies.find((a) => a.id === id)?.name ?? id;

  const visible = filter === "all" ? reports : reports.filter((r) => r.status === filter);

  const flaggedAgencies = [...stats]
    .filter((s) => s.totalReopens > 0)
    .sort((a, b) => b.totalReopens - a.totalReopens);

  const totalDisputed = flaggedAgencies.reduce((sum, s) => sum + s.totalReopens, 0);

  return (
    <main className="max-w-5xl mx-auto px-4 py-8 w-full">
      <header className="mb-8 rounded-2xl bg-gradient-to-br from-maroon-700 via-maroon-700 to-maroon-800 px-6 py-6 shadow-sm">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="bg-white rounded-lg p-1.5">
              <Image
                src="/brand/icon-mark-maroon-transparent.png"
                alt=""
                width={32}
                height={32}
                className="h-7 w-7"
                priority
              />
            </div>
            <h1 className="text-2xl font-semibold text-white">{t("appName")}</h1>
          </div>
          <LanguageSwitcher />
        </div>
        <p className="text-maroon-100/90 mt-2 max-w-2xl" style={{ color: "#f3d9e0" }}>
          {t("appTagline")}
        </p>
        <Link
          href="/report/new"
          className="inline-block mt-4 px-5 py-2.5 bg-gold-500 text-maroon-900 rounded-md text-sm font-semibold hover:bg-gold-300 transition-colors shadow"
        >
          {t("navReportHazard")}
        </Link>
      </header>

      <section className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-bold uppercase tracking-wide text-maroon-700">
            {t("dashboardAccountabilityHeading")}
          </h2>
          <span className="text-[10px] font-bold uppercase tracking-wider text-gold-700 bg-gold-100 border border-gold-300 rounded-full px-2.5 py-1">
            Core mechanism
          </span>
        </div>
        {flaggedAgencies.length === 0 ? (
          <p className="text-sm text-neutral-500">{t("dashboardNoDisputes")}</p>
        ) : (
          <div className="rounded-xl overflow-hidden border border-maroon-100 shadow-sm">
            <div className="bg-gradient-to-r from-maroon-700 to-maroon-600 px-4 py-2.5 flex items-center justify-between">
              <span className="text-xs font-semibold text-white/90 uppercase tracking-wide">
                Agencies with disputed closures
              </span>
              <span className="text-xs font-bold text-gold-300">
                {totalDisputed} total disputed
              </span>
            </div>
            <div className="bg-maroon-50 divide-y divide-maroon-100">
              {flaggedAgencies.map((s) => (
                <div key={s.agencyId} className="flex items-center justify-between px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="h-2.5 w-2.5 rounded-full bg-maroon-600 shrink-0" />
                    <div>
                      <div className="font-medium">{s.agencyName}</div>
                      <div className="text-xs text-neutral-600">
                        {s.totalReports}{" "}
                        {s.totalReports === 1
                          ? t("dashboardReportCountSuffixSingular")
                          : t("dashboardReportsCountSuffix")}{" "}
                        · {s.reportsReopenedTwicePlus} {t("dashboardReopenedTwicePlus")}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-extrabold text-maroon-700">{s.totalReopens}</div>
                    <div className="text-[10px] text-neutral-500 uppercase tracking-wide">
                      {t("dashboardTotalDisputed")}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-bold uppercase tracking-wide text-maroon-700">
            {t("dashboardAllReports")} ({reports.length})
          </h2>
          <div className="flex gap-1 flex-wrap">
            {STATUS_FILTER_KEYS.map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`text-xs px-2.5 py-1 rounded-full border transition-colors ${
                  filter === f.key
                    ? "bg-maroon-700 text-white border-maroon-700"
                    : "bg-white text-neutral-700 border-neutral-300 hover:border-maroon-400"
                }`}
              >
                {t(f.labelKey)}
              </button>
            ))}
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {visible.map((r) => (
            <ReportCard key={r.id} report={r} agencyName={agencyName(r.agencyId)} />
          ))}
        </div>
      </section>

      <footer className="mt-10 pt-5 border-t border-neutral-200 flex items-center justify-between text-xs text-neutral-400">
        <span className="flex items-center gap-3">
          Haz-Track — prototype, SQLite-backed, no real agency integration
          <Link href="/research" className="font-medium text-maroon-600 hover:text-maroon-800">
            Research &amp; prior art →
          </Link>
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
          Road Safety Hackathon
        </span>
      </footer>
    </main>
  );
}
