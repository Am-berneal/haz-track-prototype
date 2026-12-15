"use client";

import { useState } from "react";
import Link from "next/link";
import { Brand } from "@/components/ui";

const LANGUAGES = [
  { code: "en", label: "English", native: "English" },
  { code: "hi", label: "Hindi", native: "हिन्दी" },
  { code: "ta", label: "Tamil", native: "தமிழ்" },
  { code: "te", label: "Telugu", native: "తెలుగు" },
  { code: "bn", label: "Bengali", native: "বাংলা" },
];

function Toggle({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  description: string;
}) {
  return (
    <div className="flex items-start justify-between gap-gutter-md bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg">
      <div className="flex flex-col gap-gutter-xs">
        <span className="font-title text-title-md text-light-on-surface">{label}</span>
        <span className="font-body text-body-md text-light-on-surface-variant text-pretty">{description}</span>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={`relative w-14 h-8 rounded-full shrink-0 transition-colors duration-state-change ease-state-change ${
          checked ? "bg-light-primary" : "bg-light-surface-container-highest"
        }`}
      >
        <span
          className={`absolute top-1 w-6 h-6 rounded-full bg-light-surface-container-lowest shadow transition-all duration-state-change ease-state-change ${
            checked ? "left-7" : "left-1"
          }`}
        />
      </button>
    </div>
  );
}

export default function SettingsPage() {
  const [language, setLanguage] = useState("en");
  const [largeText, setLargeText] = useState(false);
  const [voiceGuidance, setVoiceGuidance] = useState(true);
  const [highContrast, setHighContrast] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface">
      <header className="max-w-2xl w-full mx-auto px-page-margin md:px-gutter-xl pt-gutter-lg pb-gutter-sm flex items-center justify-between gap-gutter-sm">
        <Link
          href="/home"
          aria-label="Back to home"
          className="min-h-11 px-gutter-md py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-primary font-label text-label-md inline-flex items-center gap-gutter-xs hover:bg-light-surface-variant focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            arrow_back
          </span>
          <span>Home</span>
        </Link>
        <Brand />
      </header>

      <main className="flex-1 max-w-2xl w-full mx-auto px-page-margin md:px-gutter-xl py-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg text-light-on-surface text-balance">
            Language &amp; accessibility
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            Make SakhiScore easier to read and hear
          </p>
        </div>

        <section aria-labelledby="language-heading" className="flex flex-col gap-gutter-md">
          <h2 id="language-heading" className="font-headline text-headline-md text-light-on-surface">
            Language
          </h2>
          <div role="radiogroup" aria-labelledby="language-heading" className="flex flex-col gap-gutter-sm">
            {LANGUAGES.map((l) => (
              <button
                key={l.code}
                type="button"
                role="radio"
                aria-checked={language === l.code}
                onClick={() => setLanguage(l.code)}
                className={`w-full flex items-center justify-between gap-gutter-md rounded-lg border p-gutter-lg text-left transition-colors duration-state-change ease-state-change ${
                  language === l.code
                    ? "bg-light-primary-container border-light-primary"
                    : "bg-light-surface-container-lowest border-light-outline-variant hover:bg-light-surface-container-low"
                }`}
              >
                <span className="flex flex-col gap-gutter-xs">
                  <span className="font-title text-title-md text-light-on-surface">{l.native}</span>
                  <span className="font-body text-body-md text-light-on-surface-variant">{l.label}</span>
                </span>
                <span
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 ${
                    language === l.code ? "border-light-primary" : "border-light-outline-variant"
                  }`}
                  aria-hidden="true"
                >
                  {language === l.code && <span className="w-3 h-3 rounded-full bg-light-primary" />}
                </span>
              </button>
            ))}
          </div>
        </section>

        <section aria-labelledby="accessibility-heading" className="flex flex-col gap-gutter-md pb-gutter-lg">
          <h2 id="accessibility-heading" className="font-headline text-headline-md text-light-on-surface">
            Accessibility
          </h2>
          <div className="flex flex-col gap-gutter-sm">
            <Toggle
              checked={largeText}
              onChange={setLargeText}
              label="Large text"
              description="Increase text size across the whole app"
            />
            <Toggle
              checked={voiceGuidance}
              onChange={setVoiceGuidance}
              label="Voice guidance"
              description="Read screens aloud and offer a 'listen' option everywhere"
            />
            <Toggle
              checked={highContrast}
              onChange={setHighContrast}
              label="High contrast"
              description="Use stronger colors and borders for low-vision users"
            />
          </div>
        </section>
      </main>
    </div>
  );
}
