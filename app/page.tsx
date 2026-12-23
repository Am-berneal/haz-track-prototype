"use client";

<<<<<<< HEAD
import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getAgencies, getReports } from "@/lib/store";
import { computeAgencyStats } from "@/lib/logic";
import { HazardReport, ReportStatus } from "@/lib/types";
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
  const [filter, setFilter] = useState<ReportStatus | "all">("all");
  const agencies = useMemo(() => getAgencies(), []);

  useEffect(() => {
    // Bootstrapping client state from localStorage (an external store) on
    // mount — this is the documented exception to "don't setState in
    // effects", not an accidental cascade.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReports(getReports());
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
          Haz-Track — prototype, no backend, no real agency integration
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
=======
import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const SLIDES = [
  {
    label: "Step 1 of 3",
    title: "Your group's credit history, finally counted.",
    body: "Every monthly saving and timely repayment your SHG makes together builds trust.",
    illustration: "figures" as const,
  },
  {
    label: "Step 2 of 3",
    title: "Hear your score explained in your own language.",
    body: "Tap once to listen in Hindi, Tamil, Telugu, Bengali, or English—anytime.",
    illustration: "voice" as const,
  },
  {
    label: "Step 3 of 3",
    title: "See how your group can build a stronger score together.",
    body: "Simple, clear steps help every member grow stronger side by side.",
    illustration: "growth" as const,
  },
];

function SlideIllustration({ kind }: { kind: "figures" | "voice" | "growth" }) {
  if (kind === "figures") {
    return (
      <svg className="w-44 h-44" viewBox="0 0 180 180" fill="none" aria-hidden="true">
        <circle cx="90" cy="78" r="56" fill="currentColor" className="text-light-surface-container" />
        <circle cx="48" cy="64" r="14" fill="currentColor" className="text-light-secondary" />
        <path d="M24 134 C24 104, 34 88, 48 88 C62 88, 72 104, 72 134 Z" fill="currentColor" className="text-light-secondary" />
        <circle cx="132" cy="64" r="14" fill="currentColor" className="text-light-tertiary-container" />
        <path d="M108 134 C108 104, 118 88, 132 88 C146 88, 156 104, 156 134 Z" fill="currentColor" className="text-light-tertiary-container" />
        <circle cx="90" cy="54" r="16" fill="currentColor" className="text-light-primary" />
        <path d="M60 138 C60 100, 72 80, 90 80 C108 80, 120 100, 120 138 Z" fill="currentColor" className="text-light-primary" />
      </svg>
    );
  }
  if (kind === "voice") {
    return (
      <svg className="w-40 h-40" viewBox="0 0 160 160" fill="none" aria-hidden="true">
        <circle cx="80" cy="80" r="56" fill="currentColor" className="text-light-surface-container" />
        <rect x="34" y="66" width="12" height="28" rx="6" fill="currentColor" className="text-light-secondary" />
        <rect x="54" y="48" width="12" height="64" rx="6" fill="currentColor" className="text-light-primary" />
        <rect x="74" y="34" width="12" height="92" rx="6" fill="currentColor" className="text-light-secondary" />
        <rect x="94" y="50" width="12" height="60" rx="6" fill="currentColor" className="text-light-primary" />
        <rect x="114" y="64" width="12" height="32" rx="6" fill="currentColor" className="text-light-secondary" />
      </svg>
    );
  }
  return (
    <svg className="w-40 h-40" viewBox="0 0 160 160" fill="none" aria-hidden="true">
      <circle cx="80" cy="80" r="56" fill="currentColor" className="text-light-surface-container" />
      <rect x="38" y="96" width="18" height="28" rx="6" fill="currentColor" className="text-light-secondary" />
      <rect x="68" y="76" width="18" height="48" rx="6" fill="currentColor" className="text-light-tertiary-container" />
      <rect x="98" y="52" width="18" height="72" rx="6" fill="currentColor" className="text-light-primary" />
      <path d="M38 82 L74 58 L114 36" stroke="currentColor" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" className="text-light-primary" />
      <path d="M98 34 L118 34 L116 54" stroke="currentColor" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" className="text-light-primary" />
    </svg>
  );
}

export default function WelcomePage() {
  const [current, setCurrent] = useState(0);
  const router = useRouter();
  const touchStartX = useRef(0);
  const slide = SLIDES[current];

  function goTo(index: number) {
    setCurrent(Math.max(0, Math.min(SLIDES.length - 1, index)));
  }

  function next() {
    if (current < SLIDES.length - 1) {
      goTo(current + 1);
    } else {
      router.push("/home");
    }
  }

  return (
    <div className="min-h-screen flex flex-col justify-between bg-light-surface">
      <header className="max-w-xl w-full mx-auto px-page-margin md:px-gutter-xl pt-gutter-lg pb-gutter-sm flex items-center justify-between gap-gutter-sm">
        <span className="font-headline text-title-lg text-light-primary">SakhiScore</span>
        <Link
          href="/home"
          className="min-h-11 px-gutter-md py-2 rounded-full text-light-primary font-label text-label-lg inline-flex items-center justify-center hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
        >
          Skip
        </Link>
      </header>

      <main
        className="flex-1 max-w-xl w-full mx-auto px-page-margin md:px-gutter-xl py-gutter-lg flex flex-col items-center justify-center"
        onTouchStart={(e) => {
          touchStartX.current = e.changedTouches[0].screenX;
        }}
        onTouchEnd={(e) => {
          const diff = touchStartX.current - e.changedTouches[0].screenX;
          if (diff > 40) next();
          if (diff < -40) goTo(current - 1);
        }}
      >
        <section aria-label={slide.label} className="w-full flex flex-col items-center text-center gap-gutter-lg">
          <div
            className="w-56 h-56 rounded-full bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center"
            role="img"
            aria-label={slide.title}
          >
            <SlideIllustration kind={slide.illustration} />
          </div>
          <div className="flex flex-col items-center gap-gutter-sm max-w-md">
            <h1 className="font-headline text-headline-lg text-light-on-surface text-balance">{slide.title}</h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">{slide.body}</p>
          </div>
        </section>
      </main>

      <footer className="max-w-xl w-full mx-auto px-page-margin md:px-gutter-xl pb-gutter-xl pt-gutter-md flex flex-col items-center gap-gutter-lg">
        <div className="flex flex-col items-center gap-gutter-xs">
          <div role="tablist" aria-label="Onboarding steps" className="flex items-center gap-gutter-sm">
            {SLIDES.map((s, i) => (
              <button
                key={s.label}
                type="button"
                role="tab"
                aria-selected={i === current}
                aria-label={s.label}
                onClick={() => goTo(i)}
                className={
                  i === current
                    ? "w-8 h-3 rounded-full bg-light-primary transition-all duration-state-change ease-state-change"
                    : "w-3 h-3 rounded-full bg-light-outline-variant transition-all duration-state-change ease-state-change"
                }
              />
            ))}
          </div>
          <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
            {current + 1} of {SLIDES.length}
          </span>
        </div>

        <button
          type="button"
          onClick={next}
          className="w-full sm:w-80 min-h-14 px-gutter-xl py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg inline-flex items-center justify-center gap-gutter-sm hover:bg-light-primary-container active:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
        >
          <span>{current === SLIDES.length - 1 ? "Get started" : "Next"}</span>
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            arrow_forward
          </span>
        </button>
      </footer>
    </div>
>>>>>>> e7fc8a23b4f9b31916e70e6a42439f233a9c7af6
  );
}
