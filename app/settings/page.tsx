"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { resetDemoData } from "@/lib/apiClient";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { LANGUAGES } from "@/lib/i18n/translations";

export default function SettingsPage() {
  const { language, setLanguage, t } = useLanguage();
  const [resetting, setResetting] = useState(false);
  const [resetDone, setResetDone] = useState(false);
  const [notifyStatus, setNotifyStatus] = useState(true);
  const [notifyNearMiss, setNotifyNearMiss] = useState(false);

  async function handleReset() {
    if (!window.confirm(t("settingsResetDataConfirm"))) return;
    setResetting(true);
    setResetDone(false);
    try {
      await resetDemoData();
      setResetDone(true);
    } finally {
      setResetting(false);
    }
  }

  return (
    <main className="max-w-xl mx-auto px-4 py-8 w-full animate-fade-up">
      <header className="mb-6">
        <h1 className="text-2xl font-semibold text-maroon-900">{t("settingsHeading")}</h1>
      </header>

      <section className="bg-white rounded-xl border border-neutral-200 p-5 shadow-sm mb-5">
        <h2 className="text-sm font-bold uppercase tracking-wide text-maroon-700 mb-3">
          {t("settingsLanguage")}
        </h2>
        <div className="flex gap-2">
          {LANGUAGES.map((l) => (
            <button
              key={l.code}
              onClick={() => setLanguage(l.code)}
              className={`flex-1 px-4 py-2.5 rounded-lg border text-sm font-medium transition-all duration-150 ${
                language === l.code
                  ? "bg-maroon-700 text-white border-maroon-700 shadow-sm"
                  : "bg-white text-neutral-700 border-neutral-300 hover:border-maroon-400 hover:scale-[1.02]"
              }`}
            >
              {l.nativeLabel}
            </button>
          ))}
        </div>
        <p className="text-xs text-neutral-500 mt-2">{t("settingsLanguageNote")}</p>
      </section>

      <section className="bg-white rounded-xl border border-neutral-200 p-5 shadow-sm mb-5">
        <h2 className="text-sm font-bold uppercase tracking-wide text-maroon-700 mb-3">
          Notifications
        </h2>
        <div className="space-y-3">
          <ToggleRow
            label="Notify me when my report changes status"
            checked={notifyStatus}
            onChange={setNotifyStatus}
          />
          <ToggleRow
            label="Notify me about near-miss hotspots near me"
            checked={notifyNearMiss}
            onChange={setNotifyNearMiss}
          />
        </div>
        <p className="text-xs text-neutral-400 mt-3">
          Demo only — this prototype has no push/notification backend; toggles aren&apos;t persisted.
        </p>
      </section>

      <section className="bg-white rounded-xl border border-neutral-200 p-5 shadow-sm mb-5">
        <h2 className="text-sm font-bold uppercase tracking-wide text-maroon-700 mb-3">
          {t("settingsDataHeading")}
        </h2>
        <button
          onClick={handleReset}
          disabled={resetting}
          className="px-4 py-2 rounded-md border border-maroon-300 text-maroon-700 bg-maroon-50 text-sm font-semibold hover:bg-maroon-100 disabled:opacity-60 transition-transform hover:scale-[1.02] active:scale-95"
        >
          {resetting ? "…" : t("settingsResetData")}
        </button>
        <p className="text-xs text-neutral-500 mt-2">{t("settingsResetDataNote")}</p>
        {resetDone && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs font-semibold text-emerald-700 mt-2"
          >
            {t("settingsResetDataDone")}
          </motion.p>
        )}
      </section>

      <section className="px-1 text-xs text-neutral-400">
        <h2 className="text-[11px] font-bold uppercase tracking-wide text-neutral-400 mb-1">
          {t("settingsAboutHeading")}
        </h2>
        <p>{t("settingsAboutVersion")}</p>
        <a
          href="https://github.com/Am-berneal/haz-track-prototype"
          target="_blank"
          rel="noreferrer"
          className="inline-block mt-1 text-maroon-600 hover:text-maroon-800 font-medium"
        >
          {t("settingsViewOnGithub")} →
        </a>
      </section>
    </main>
  );
}

function ToggleRow({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex items-center justify-between gap-4 cursor-pointer">
      <span className="text-sm text-neutral-700">{label}</span>
      <button
        type="button"
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-200 ${
          checked ? "bg-maroon-700" : "bg-neutral-300"
        }`}
        aria-pressed={checked}
      >
        <motion.span
          layout
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          className="absolute top-0.5 h-5 w-5 rounded-full bg-white shadow"
          style={{ left: checked ? "calc(100% - 22px)" : "2px" }}
        />
      </button>
    </label>
  );
}
