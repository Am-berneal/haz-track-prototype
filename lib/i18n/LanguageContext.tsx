"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { DEFAULT_LANGUAGE, Language, translations, TranslationKey } from "./translations";

const STORAGE_KEY = "road-safety-tracker/language/v1";

type LanguageContextValue = {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: TranslationKey) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function isLanguage(value: string | null): value is Language {
  return value === "en" || value === "hi";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(DEFAULT_LANGUAGE);

  useEffect(() => {
    // Reading a persisted preference from localStorage (an external store)
    // on mount — the same documented exception used elsewhere in this app
    // for bootstrapping client state. See app/page.tsx for the original
    // justification.
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (isLanguage(stored)) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setLanguageState(stored);
      }
    } catch {
      // localStorage can throw (private browsing, quota, disabled storage).
      // Falling back to DEFAULT_LANGUAGE is the correct, already-applied
      // behaviour, so there is nothing further to do here.
    }
  }, []);

  useEffect(() => {
    // Keep the <html lang> attribute in sync for screen readers and other
    // assistive tech — Next's App Router sets it statically in
    // app/layout.tsx (server-rendered, so it can't know the client's
    // stored preference yet), so this client-side sync is the correct
    // place to update it once the real language is known.
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Same as above: persistence is best-effort, not required for the
      // language switch itself to work for the rest of this session.
    }
  };

  const t = (key: TranslationKey): string => translations[language][key];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used inside a <LanguageProvider>");
  }
  return ctx;
}
