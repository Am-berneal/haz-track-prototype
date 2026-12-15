"use client";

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
  );
}
