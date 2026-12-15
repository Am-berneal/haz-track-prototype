"use client";

import { useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Brand, Button } from "@/components/ui";

export default function VerifyClient() {
  const router = useRouter();
  const params = useSearchParams();
  const phone = params.get("phone") ?? "";
  const [digits, setDigits] = useState(["", "", "", ""]);
  const [error, setError] = useState(false);
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);

  const code = digits.join("");
  const isComplete = code.length === 4;

  function setDigit(index: number, value: string) {
    const v = value.replace(/\D/g, "").slice(-1);
    setDigits((prev) => {
      const next = [...prev];
      next[index] = v;
      return next;
    });
    setError(false);
    if (v && index < 3) {
      inputsRef.current[index + 1]?.focus();
    }
  }

  function onKeyDown(index: number, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  }

  function verify() {
    if (!isComplete) return;
    // Prototype: any 4-digit code is accepted, matching this project's no-backend fixture approach.
    router.push("/home");
  }

  return (
    <div className="min-h-screen flex flex-col bg-light-surface">
      <header className="max-w-md w-full mx-auto px-page-margin md:px-gutter-xl pt-gutter-xl pb-gutter-sm flex items-center justify-center">
        <Brand />
      </header>

      <main className="flex-1 max-w-md w-full mx-auto px-page-margin md:px-gutter-xl py-gutter-lg flex flex-col justify-center gap-gutter-xl">
        <div className="flex flex-col items-center gap-gutter-sm text-center">
          <span className="w-16 h-16 rounded-full bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center">
            <span className="material-symbols-outlined text-headline-lg" aria-hidden="true">
              sms
            </span>
          </span>
          <h1 className="font-headline text-headline-lg text-light-on-surface text-balance">
            Enter the code
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            We sent a 4-digit code to {phone ? `+91 ${phone}` : "your number"}
          </p>
        </div>

        <div
          role="group"
          aria-label="One-time passcode, 4 digits"
          className="flex items-center justify-center gap-gutter-sm"
        >
          {digits.map((d, i) => (
            <input
              key={i}
              ref={(el) => {
                inputsRef.current[i] = el;
              }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              aria-label={`Digit ${i + 1} of 4`}
              value={d}
              onChange={(e) => setDigit(i, e.target.value)}
              onKeyDown={(e) => onKeyDown(i, e)}
              className={`w-14 h-16 text-center font-display text-headline-lg rounded-md border-2 bg-light-surface-container-lowest text-light-on-surface focus:outline-none transition-colors duration-state-change ease-state-change ${
                error ? "border-light-error" : "border-light-outline-variant focus:border-light-primary"
              }`}
            />
          ))}
        </div>

        {error && (
          <p className="font-label text-label-md text-light-error text-center" role="alert">
            That code didn&apos;t work. Please try again.
          </p>
        )}

        <Button onClick={verify} icon="check" disabled={!isComplete}>
          Verify and continue
        </Button>

        <button
          type="button"
          className="font-label text-label-lg text-light-primary text-center hover:underline"
        >
          Resend code
        </button>
      </main>
    </div>
  );
}
