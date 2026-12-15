"use client";

import { useEffect, useRef, useState } from "react";
import { Group } from "@/lib/types";
import { BackLink } from "@/components/ui";

const WIDTH_CLASSES = ["w-1/6", "w-5/12", "w-11/12"];
const PERCENTS = [18, 45, 92];
const TIMES = ["0:05", "0:12", "0:25"];

export default function ListenClient({ group }: { group: Group }) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [step, setStep] = useState(1);
  const utteranceSpokenRef = useRef(false);

  const captions = [
    `Your group, ${group.name}, has a score of ${group.groupScore} out of 100.`,
    `This is a strong standing because all ${group.memberCount} members have kept steady repayments for ${group.monthsActive} months.`,
    `Your own score is ${group.individualScore} out of 100, which is close to your group's average.`,
  ];

  useEffect(() => {
    if (!isPlaying || utteranceSpokenRef.current) return;
    utteranceSpokenRef.current = true;
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
        const msg = new SpeechSynthesisUtterance(captions.join(" "));
        window.speechSynthesis.speak(msg);
      } catch {
        // speechSynthesis can be unavailable/sandboxed — playback UI still works.
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function togglePlay() {
    setIsPlaying((p) => {
      const next = !p;
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        try {
          if (!next) window.speechSynthesis.cancel();
        } catch {
          // ignore
        }
      }
      return next;
    });
  }

  function replay() {
    setIsPlaying(true);
    setStep(0);
    utteranceSpokenRef.current = false;
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
        const msg = new SpeechSynthesisUtterance(captions.join(" "));
        window.speechSynthesis.speak(msg);
        utteranceSpokenRef.current = true;
      } catch {
        // ignore
      }
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-light-surface">
      <header className="max-w-2xl w-full mx-auto px-page-margin md:px-gutter-xl pt-gutter-lg pb-gutter-sm flex items-center justify-between gap-gutter-sm">
        <BackLink href={`/groups/${group.id}/score`} label="Back to score" />
        <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-full bg-light-surface-container-low text-light-on-surface font-label text-label-md">
          <span className="material-symbols-outlined text-body-lg text-light-secondary" aria-hidden="true">
            translate
          </span>
          English
        </span>
      </header>

      <main className="flex-1 max-w-2xl w-full mx-auto px-page-margin md:px-gutter-xl py-gutter-lg flex flex-col items-center justify-center gap-gutter-xl">
        <section aria-label="Audio playback" className="w-full flex flex-col items-center gap-gutter-lg">
          <div
            className="w-36 h-36 rounded-full bg-light-surface-container-low border-2 border-light-outline-variant flex items-center justify-center"
            role="img"
            aria-label="Audio explanation playing"
          >
            <svg className="w-24 h-24" viewBox="0 0 96 96" fill="none" aria-hidden="true">
              <rect x="14" y="38" width="8" height="20" rx="4" fill="currentColor" className="text-light-secondary" />
              <rect x="28" y="24" width="8" height="48" rx="4" fill="currentColor" className="text-light-primary" />
              <rect x="44" y="14" width="8" height="68" rx="4" fill="currentColor" className="text-light-secondary" />
              <rect x="60" y="26" width="8" height="44" rx="4" fill="currentColor" className="text-light-primary" />
              <rect x="74" y="36" width="8" height="24" rx="4" fill="currentColor" className="text-light-secondary" />
            </svg>
          </div>

          <h1 className="font-headline text-headline-md text-light-on-surface text-center text-balance">
            {group.name}
          </h1>

          <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-gutter-md">
            <button
              type="button"
              aria-pressed={isPlaying}
              onClick={togglePlay}
              className="w-full sm:w-auto min-h-14 px-gutter-xl py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg inline-flex items-center justify-center gap-gutter-sm hover:bg-light-primary-container active:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                {isPlaying ? "pause" : "play_arrow"}
              </span>
              <span>{isPlaying ? "Pause" : "Play"}</span>
            </button>
            <button
              type="button"
              onClick={replay}
              className="w-full sm:w-auto min-h-14 px-gutter-xl py-3 rounded-full bg-light-surface-container-lowest border-2 border-light-primary text-light-primary font-label text-label-lg inline-flex items-center justify-center gap-gutter-sm hover:bg-light-surface-variant active:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                replay
              </span>
              <span>Replay</span>
            </button>
          </div>

          <div className="w-full flex flex-col gap-gutter-xs">
            <div
              className="w-full h-3 rounded-full bg-light-surface-container-highest overflow-hidden"
              role="progressbar"
              aria-label="Playback position"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={PERCENTS[step]}
            >
              <div
                className={`h-full ${WIDTH_CLASSES[step]} rounded-full bg-light-secondary transition-all duration-surface-enter ease-surface-enter`}
              />
            </div>
            <div className="flex items-center justify-between text-light-on-surface-variant">
              <span className="font-mono text-mono-md tabular-nums">{TIMES[step]}</span>
              <span className="font-mono text-mono-md tabular-nums">0:28</span>
            </div>
          </div>
        </section>

        <section
          aria-label="Spoken explanation captions"
          aria-live="polite"
          className="w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md"
        >
          {captions.map((c, i) => (
            <button
              key={c}
              type="button"
              onClick={() => setStep(i)}
              className={`text-left rounded-md px-gutter-md py-gutter-sm text-pretty font-body text-body-lg ${
                i === step
                  ? "bg-light-surface-container-low text-light-on-surface"
                  : "text-light-on-surface-variant"
              }`}
            >
              {c}
            </button>
          ))}
        </section>
      </main>
    </div>
  );
}
