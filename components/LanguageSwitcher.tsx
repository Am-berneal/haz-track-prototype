"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";
import { LANGUAGES } from "@/lib/i18n/translations";

export function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <label className="inline-flex items-center gap-2 text-xs text-neutral-600">
      <span className="sr-only">{t("languageSwitcherLabel")}</span>
      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value as typeof language)}
        className="border border-neutral-300 rounded-md px-2 py-1 bg-white text-neutral-800"
        aria-label={t("languageSwitcherLabel")}
      >
        {LANGUAGES.map((l) => (
          <option key={l.code} value={l.code}>
            {l.nativeLabel}
          </option>
        ))}
      </select>
    </label>
  );
}
