"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Brand, Button } from "@/components/ui";

export default function LoginPage() {
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const isValid = /^[6-9]\d{9}$/.test(phone);

  function submit() {
    if (!isValid) return;
    router.push(`/login/verify?phone=${encodeURIComponent(phone)}`);
  }

  return (
    <div className="min-h-screen flex flex-col bg-light-surface">
      <header className="max-w-md w-full mx-auto px-page-margin md:px-gutter-xl pt-gutter-xl pb-gutter-sm flex items-center justify-center">
        <Brand />
      </header>

      <main className="flex-1 max-w-md w-full mx-auto px-page-margin md:px-gutter-xl py-gutter-lg flex flex-col justify-center gap-gutter-xl">
        <div className="flex flex-col items-center gap-gutter-sm text-center">
          <span className="w-16 h-16 rounded-full bg-light-primary-container text-light-on-primary-container flex items-center justify-center">
            <span className="material-symbols-outlined text-headline-lg" aria-hidden="true">
              diversity_3
            </span>
          </span>
          <h1 className="font-headline text-headline-lg text-light-on-surface text-balance">
            Welcome back
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            Enter your mobile number to sign in
          </p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
          className="flex flex-col gap-gutter-md"
        >
          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="phone-input" className="font-title text-title-md text-light-on-surface">
              Mobile number
            </label>
            <div className="flex items-center gap-gutter-sm bg-light-surface-container-lowest border-2 border-light-outline-variant rounded-md px-gutter-md min-h-14 focus-within:border-light-primary transition-colors duration-state-change ease-state-change">
              <span className="font-mono text-mono-md text-light-on-surface-variant shrink-0">+91</span>
              <input
                id="phone-input"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                autoComplete="tel-national"
                placeholder="98765 43210"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                className="w-full border-0 bg-transparent p-0 font-body text-body-lg text-light-on-surface placeholder:text-light-on-surface-variant focus:ring-0 focus:outline-none tabular-nums"
              />
            </div>
            {phone.length > 0 && !isValid && (
              <p className="font-label text-label-md text-light-error" role="alert">
                Enter a valid 10-digit mobile number
              </p>
            )}
          </div>

          <Button type="submit" icon="arrow_forward" disabled={!isValid}>
            Send OTP
          </Button>
        </form>
      </main>
    </div>
  );
}
