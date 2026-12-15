"use client";

import { Group } from "@/lib/types";
import { Brand, LinkButton } from "@/components/ui";

const STAGES = [
  { key: "received", label: "Received", icon: "task_alt" },
  { key: "review", label: "Under review", icon: "visibility" },
  { key: "answered", label: "Answered", icon: "chat" },
];

function hear(question: string) {
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    try {
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(
        new SpeechSynthesisUtterance(
          `Your question has been received. We will get back to you soon. You asked: ${question}`
        )
      );
    } catch {
      // ignore — speech synthesis may be unavailable
    }
  }
}

export default function SubmittedClient({ group, question }: { group: Group; question: string }) {
  return (
    <div className="min-h-screen flex flex-col bg-light-surface">
      <header className="max-w-2xl w-full mx-auto px-page-margin md:px-gutter-xl pt-gutter-lg pb-gutter-sm flex items-center justify-between gap-gutter-sm">
        <Brand />
      </header>

      <main className="flex-1 max-w-2xl w-full mx-auto px-page-margin md:px-gutter-xl py-gutter-lg flex flex-col items-center text-center gap-gutter-xl">
        <div
          className="w-24 h-24 rounded-full bg-light-success-container text-light-on-success-container flex items-center justify-center"
          role="img"
          aria-label="Question submitted successfully"
        >
          <span
            className="material-symbols-outlined text-display-lg-mobile"
            style={{ fontVariationSettings: "'FILL' 1" }}
            aria-hidden="true"
          >
            check_circle
          </span>
        </div>

        <div className="flex flex-col items-center gap-gutter-sm max-w-md">
          <h1 className="font-headline text-headline-lg text-light-on-surface text-balance">
            Your question was submitted
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            We&apos;ll get back to you soon about {group.name}
          </p>
        </div>

        <section className="w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm text-left">
          <span className="font-label text-label-md text-light-on-surface-variant">You asked</span>
          <p className="font-body text-body-lg text-light-on-surface text-pretty">&ldquo;{question}&rdquo;</p>
        </section>

        <button
          type="button"
          onClick={() => hear(question)}
          className="w-full sm:w-auto min-h-14 px-gutter-xl py-3 rounded-full bg-light-surface-container-lowest border-2 border-light-primary text-light-primary font-label text-label-lg inline-flex items-center justify-center gap-gutter-sm hover:bg-light-surface-variant transition-colors duration-state-change ease-state-change"
        >
          <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
            volume_up
          </span>
          <span>Hear this confirmation</span>
        </button>

        <ol aria-label="Question status" className="w-full flex items-start justify-between gap-gutter-sm">
          {STAGES.map((s, i) => (
            <li key={s.key} className="flex-1 flex flex-col items-center gap-gutter-xs">
              <span
                className={`w-11 h-11 rounded-full flex items-center justify-center ${
                  i === 0
                    ? "bg-light-success text-light-on-success"
                    : "bg-light-surface-container text-light-on-surface-variant"
                }`}
                aria-hidden="true"
              >
                <span className="material-symbols-outlined text-title-lg">{s.icon}</span>
              </span>
              <span className="font-label text-label-md text-light-on-surface-variant text-center">{s.label}</span>
            </li>
          ))}
        </ol>

        <LinkButton href={`/groups/${group.id}/score`} icon="arrow_forward">
          Back to your score
        </LinkButton>
      </main>
    </div>
  );
}
