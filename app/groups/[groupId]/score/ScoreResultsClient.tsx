"use client";

import { useState } from "react";
import Link from "next/link";
import { Group } from "@/lib/types";
import { BackLink, Badge, Brand, CircularGauge } from "@/components/ui";

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "hi", label: "Hindi" },
  { code: "ta", label: "Tamil" },
  { code: "te", label: "Telugu" },
  { code: "bn", label: "Bengali" },
];

export default function ScoreResultsClient({ group }: { group: Group }) {
  const [lang, setLang] = useState("en");

  return (
    <div className="min-h-screen flex flex-col bg-light-surface">
      <header className="bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-4xl mx-auto px-page-margin md:px-gutter-xl py-gutter-md md:py-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm">
            <BackLink href="/home" label="All groups" />
            <Brand />
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-headline-lg text-light-on-surface text-balance">{group.name}</h1>
            <p className="font-body text-body-md text-light-on-surface-variant flex items-center gap-gutter-xs">
              <span className="material-symbols-outlined text-title-lg text-light-secondary" aria-hidden="true">
                group
              </span>
              <span>
                <span className="font-mono text-mono-md tabular-nums">{group.memberCount}</span> members
              </span>
            </p>
          </div>

          <div role="group" aria-label="Choose your language" className="flex flex-wrap items-center gap-gutter-sm">
            {LANGUAGES.map((l) => (
              <button
                key={l.code}
                type="button"
                aria-pressed={lang === l.code}
                onClick={() => setLang(l.code)}
                className={
                  lang === l.code
                    ? "min-h-11 px-gutter-md py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md inline-flex items-center justify-center transition-colors duration-state-change ease-state-change"
                    : "min-h-11 px-gutter-md py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-md inline-flex items-center justify-center hover:bg-light-surface-container transition-colors duration-state-change ease-state-change"
                }
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-4xl mx-auto px-page-margin md:px-gutter-xl py-gutter-lg md:py-gutter-xl flex flex-col gap-gutter-xl">
        <div>
          <Link
            href={`/groups/${group.id}/score/listen`}
            className="w-full md:w-auto min-h-14 px-gutter-xl py-3 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-lg inline-flex items-center justify-center gap-gutter-sm hover:opacity-95 active:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary transition-opacity duration-state-change ease-state-change"
          >
            <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
              volume_up
            </span>
            <span>Hear this explained</span>
          </Link>
        </div>

        <section
          aria-labelledby="group-score-heading"
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg"
        >
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <h2 id="group-score-heading" className="font-headline text-headline-md text-light-on-surface">
              Your Group&apos;s Score
            </h2>
            <Badge tone="success" icon="check_circle">
              {group.groupScoreLabel}
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-center">
            <div className="md:col-span-5 flex flex-col items-center gap-gutter-sm">
              <CircularGauge
                value={group.groupScore ?? 0}
                size="lg"
                label={`Group score ${group.groupScore} out of 100, ${group.groupScoreLabel}`}
              />
              <div className="flex items-center gap-gutter-md text-light-on-surface-variant">
                <span className="inline-flex items-center gap-gutter-xs font-label text-label-md">
                  <span className="w-3 h-3 rounded-full bg-light-error" aria-hidden="true" />
                  Needs care
                </span>
                <span className="inline-flex items-center gap-gutter-xs font-label text-label-md">
                  <span className="w-3 h-3 rounded-full bg-light-warning" aria-hidden="true" />
                  Building
                </span>
                <span className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-success">
                  <span className="w-3 h-3 rounded-full bg-light-success" aria-hidden="true" />
                  Strong
                </span>
              </div>
            </div>

            <div className="md:col-span-7 flex flex-col gap-gutter-md">
              <h3 className="font-title text-title-md text-light-on-surface">What helped this score</h3>
              <ul className="flex flex-col gap-gutter-md">
                {(group.whatHelped ?? []).map((item) => (
                  <li key={item} className="flex items-start gap-gutter-sm">
                    <span
                      className="material-symbols-outlined text-title-lg text-light-success shrink-0 mt-0.5"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                      aria-hidden="true"
                    >
                      check_circle
                    </span>
                    <span className="font-body text-body-md text-light-on-surface text-pretty">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="individual-score-heading"
          className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg"
        >
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <h2 id="individual-score-heading" className="font-headline text-headline-md text-light-on-surface">
              Your Individual Score
            </h2>
            <Badge tone="success" icon="check_circle">
              {group.individualScoreLabel}
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-center">
            <div className="md:col-span-4 flex justify-center">
              <CircularGauge
                value={group.individualScore ?? 0}
                size="md"
                label={`Your individual score ${group.individualScore} out of 100, ${group.individualScoreLabel}`}
              />
            </div>
            <div className="md:col-span-8 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex items-start gap-gutter-sm">
              <span className="material-symbols-outlined text-title-lg text-light-primary shrink-0 mt-0.5" aria-hidden="true">
                info
              </span>
              <p className="font-body text-body-md text-light-on-surface text-pretty">
                Your score is close to your group&apos;s average (
                <span className="font-mono text-mono-md tabular-nums">{group.groupScore}</span>). Continuing your
                timely monthly savings and loan repayments keeps both your score and your group&apos;s score
                strong.
              </p>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
          <Link
            href={`/groups/${group.id}/score/history`}
            className="min-h-14 px-gutter-lg py-3 rounded-full bg-light-surface-container-lowest border-2 border-light-primary text-light-primary font-label text-label-lg inline-flex items-center justify-center gap-gutter-sm hover:bg-light-surface-variant transition-colors duration-state-change ease-state-change"
          >
            Score history
          </Link>
          <Link
            href={`/groups/${group.id}/loan`}
            className="min-h-14 px-gutter-lg py-3 rounded-full bg-light-surface-container-lowest border-2 border-light-primary text-light-primary font-label text-label-lg inline-flex items-center justify-center gap-gutter-sm hover:bg-light-surface-variant transition-colors duration-state-change ease-state-change"
          >
            Loan next steps
          </Link>
          <Link
            href={`/groups/${group.id}/ask`}
            className="min-h-14 px-gutter-lg py-3 rounded-full bg-light-surface-container-lowest border-2 border-light-primary text-light-primary font-label text-label-lg inline-flex items-center justify-center gap-gutter-sm hover:bg-light-surface-variant transition-colors duration-state-change ease-state-change"
          >
            Ask a question
          </Link>
        </div>
      </main>
    </div>
  );
}
