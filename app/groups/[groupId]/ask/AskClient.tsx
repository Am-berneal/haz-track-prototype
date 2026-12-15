"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Group } from "@/lib/types";
import { QUICK_QUESTIONS } from "@/lib/fixtures";
import { BackLink, Brand, Button } from "@/components/ui";

export default function AskClient({ group }: { group: Group }) {
  const router = useRouter();
  const [question, setQuestion] = useState("");
  const [isListening, setIsListening] = useState(false);

  function pickQuick(q: string) {
    setQuestion(q);
  }

  function toggleVoice() {
    setIsListening((v) => !v);
    if (!isListening && typeof window !== "undefined" && "speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(new SpeechSynthesisUtterance("Listening. Please speak your question."));
      } catch {
        // ignore — speech synthesis may be unavailable in this environment
      }
    }
  }

  function submit() {
    if (!question.trim()) return;
    router.push(`/groups/${group.id}/ask/submitted?q=${encodeURIComponent(question.trim())}`);
  }

  return (
    <div className="min-h-screen flex flex-col bg-light-surface">
      <header className="max-w-2xl w-full mx-auto px-page-margin md:px-gutter-xl pt-gutter-lg pb-gutter-sm flex items-center justify-between gap-gutter-sm">
        <BackLink href={`/groups/${group.id}/score`} label="Back to score" />
        <Brand />
      </header>

      <main className="flex-1 max-w-2xl w-full mx-auto px-page-margin md:px-gutter-xl py-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg text-light-on-surface text-balance">Ask a question</h1>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            About {group.name}&apos;s score — we&apos;ll get back to you soon
          </p>
        </div>

        <section aria-label="Quick questions" className="flex flex-col gap-gutter-sm">
          <h2 className="font-title text-title-md text-light-on-surface">Common questions</h2>
          <div className="flex flex-wrap gap-gutter-sm">
            {QUICK_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => pickQuick(q)}
                className={
                  question === q
                    ? "min-h-11 px-gutter-md py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md text-left transition-colors duration-state-change ease-state-change"
                    : "min-h-11 px-gutter-md py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-md text-left hover:bg-light-surface-container transition-colors duration-state-change ease-state-change"
                }
              >
                {q}
              </button>
            ))}
          </div>
        </section>

        <section aria-label="Your question" className="flex flex-col gap-gutter-sm">
          <label htmlFor="question-input" className="font-title text-title-md text-light-on-surface">
            Or write your own
          </label>
          <div className="relative">
            <textarea
              id="question-input"
              rows={5}
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Type your question here..."
              className="w-full resize-none bg-light-surface-container-lowest border-2 border-light-outline-variant rounded-md p-gutter-md pr-16 font-body text-body-lg text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-0 focus:outline-none transition-colors duration-state-change ease-state-change"
            />
            <button
              type="button"
              aria-pressed={isListening}
              aria-label={isListening ? "Stop voice input" : "Start voice input"}
              onClick={toggleVoice}
              className={
                isListening
                  ? "absolute bottom-gutter-sm right-gutter-sm w-11 h-11 rounded-full bg-light-error text-light-on-error flex items-center justify-center transition-colors duration-state-change ease-state-change"
                  : "absolute bottom-gutter-sm right-gutter-sm w-11 h-11 rounded-full bg-light-secondary text-light-on-secondary flex items-center justify-center hover:opacity-90 transition-colors duration-state-change ease-state-change"
              }
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                {isListening ? "mic_off" : "mic"}
              </span>
            </button>
          </div>
          {isListening && (
            <p className="font-label text-label-md text-light-secondary" aria-live="polite">
              Listening... tap the microphone again to stop.
            </p>
          )}
        </section>

        <Button onClick={submit} icon="send" disabled={!question.trim()}>
          Submit question
        </Button>
      </main>
    </div>
  );
}
