// Shared sticker-sheet components, ported from the design system's
// components/badge.html, button.html, card.html, searchbar.html,
// typography.html references into real React components.
"use client";

import Link from "next/link";
import { ReactNode } from "react";

export function Badge({
  tone,
  icon,
  children,
}: {
  tone: "success" | "warning" | "neutral";
  icon?: string;
  children: ReactNode;
}) {
  const toneClasses =
    tone === "success"
      ? "bg-light-success-container text-light-on-success-container"
      : tone === "warning"
        ? "bg-light-warning-container text-light-on-warning-container"
        : "bg-light-surface-container-low text-light-on-surface";
  return (
    <span
      role="status"
      className={`inline-flex items-center gap-gutter-xs px-3 py-1 rounded-full font-label text-label-md ${toneClasses}`}
    >
      {icon && (
        <span
          className="material-symbols-outlined text-body-lg"
          style={{ fontVariationSettings: "'FILL' 1" }}
          aria-hidden="true"
        >
          {icon}
        </span>
      )}
      {children}
    </span>
  );
}

const buttonBase =
  "min-h-14 px-gutter-xl py-3 rounded-full font-label text-label-lg inline-flex items-center justify-center gap-gutter-sm transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

const buttonVariants = {
  primary:
    "bg-light-primary text-light-on-primary hover:bg-light-primary-container active:opacity-90 focus-visible:outline-light-primary",
  secondary:
    "bg-light-secondary text-light-on-secondary hover:opacity-95 active:opacity-90 focus-visible:outline-light-secondary transition-opacity",
  outline:
    "bg-light-surface-container-lowest border-2 border-light-primary text-light-primary hover:bg-light-surface-variant active:opacity-90 focus-visible:outline-light-primary",
};

type ButtonVariant = keyof typeof buttonVariants;

export function Button({
  variant = "primary",
  icon,
  iconPosition = "trailing",
  fullWidthOnMobile = true,
  className = "",
  children,
  ...rest
}: {
  variant?: ButtonVariant;
  icon?: string;
  iconPosition?: "leading" | "trailing";
  fullWidthOnMobile?: boolean;
  className?: string;
  children: ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={`${buttonBase} ${buttonVariants[variant]} ${fullWidthOnMobile ? "w-full sm:w-auto" : ""} ${className}`}
      {...rest}
    >
      {icon && iconPosition === "leading" && (
        <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
          {icon}
        </span>
      )}
      <span>{children}</span>
      {icon && iconPosition === "trailing" && (
        <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
          {icon}
        </span>
      )}
    </button>
  );
}

export function LinkButton({
  href,
  variant = "primary",
  icon,
  className = "",
  children,
}: {
  href: string;
  variant?: ButtonVariant;
  icon?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`${buttonBase} ${buttonVariants[variant]} w-full sm:w-80 ${className}`}
    >
      <span>{children}</span>
      {icon && (
        <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
          {icon}
        </span>
      )}
    </Link>
  );
}

export function BackLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="min-h-11 px-gutter-md py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-primary font-label text-label-md inline-flex items-center gap-gutter-xs hover:bg-light-surface-variant focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
    >
      <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
        arrow_back
      </span>
      <span>{label}</span>
    </Link>
  );
}

export function Brand() {
  return (
    <span className="font-headline text-title-lg text-light-primary">SakhiScore</span>
  );
}

export function Card({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md ${className}`}
    >
      {children}
    </div>
  );
}

export function CircularGauge({
  value,
  size = "lg",
  label,
}: {
  value: number; // 0..100
  size?: "lg" | "md";
  label: string;
}) {
  const dims = size === "lg" ? { box: 176, r: 66, stroke: 14 } : { box: 144, r: 56, stroke: 12 };
  const circumference = 2 * Math.PI * dims.r;
  const dashoffset = circumference * (1 - value / 100);
  const center = dims.box / 2;
  return (
    <div
      className={size === "lg" ? "relative w-44 h-44 flex items-center justify-center" : "relative w-36 h-36 flex items-center justify-center"}
      role="img"
      aria-label={label}
    >
      <svg
        className={size === "lg" ? "w-44 h-44 -rotate-90" : "w-36 h-36 -rotate-90"}
        viewBox={`0 0 ${dims.box} ${dims.box}`}
        aria-hidden="true"
      >
        <circle
          cx={center}
          cy={center}
          r={dims.r}
          fill="none"
          stroke="currentColor"
          strokeWidth={dims.stroke}
          className="text-light-surface-container-high"
        />
        <circle
          cx={center}
          cy={center}
          r={dims.r}
          fill="none"
          stroke="currentColor"
          strokeWidth={dims.stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashoffset}
          className="text-light-success"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className={
            size === "lg"
              ? "font-display text-display-lg text-light-on-surface tabular-nums"
              : "font-headline text-headline-lg text-light-on-surface tabular-nums"
          }
        >
          {value}
        </span>
        <span
          className={
            size === "lg"
              ? "font-body text-body-md text-light-on-surface-variant tabular-nums"
              : "font-label text-label-md text-light-on-surface-variant tabular-nums"
          }
        >
          out of 100
        </span>
      </div>
    </div>
  );
}
