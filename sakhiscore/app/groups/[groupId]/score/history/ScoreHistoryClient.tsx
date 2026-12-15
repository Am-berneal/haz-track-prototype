"use client";

import { useState } from "react";
import { Group, ScoreHistoryPoint, TimelineEvent } from "@/lib/types";
import { BackLink, Brand } from "@/components/ui";

function LineChart({
  data,
  colorClass,
  ariaLabel,
}: {
  data: ScoreHistoryPoint[];
  colorClass: string;
  ariaLabel: string;
}) {
  const points = data.map((d, i) => {
    const x = 6 + (i * (324 - 6)) / Math.max(1, data.length - 1);
    const y = 130 - d.score * 1.2;
    return { x, y };
  });
  const polylinePoints = points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");

  return (
    <div className="flex items-stretch gap-gutter-sm">
      <div className="flex flex-col justify-between py-2 text-light-on-surface-variant shrink-0">
        <span className="font-label text-label-md tabular-nums">100</span>
        <span className="font-label text-label-md tabular-nums">50</span>
        <span className="font-label text-label-md tabular-nums">0</span>
      </div>
      <div className="flex-1 flex flex-col gap-gutter-xs">
        <svg className="w-full h-44 overflow-visible" viewBox="0 0 330 140" preserveAspectRatio="none" role="img" aria-label={ariaLabel}>
          <line x1="0" y1="10" x2="330" y2="10" stroke="currentColor" strokeWidth="1" className="text-light-outline-variant" />
          <line x1="0" y1="70" x2="330" y2="70" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" className="text-light-outline-variant" />
          <line x1="0" y1="130" x2="330" y2="130" stroke="currentColor" strokeWidth="1" className="text-light-outline-variant" />
          <polyline fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" className={colorClass} points={polylinePoints} />
          {points.length > 0 && (
            <circle cx={points[0].x} cy={points[0].y} r="5" fill="currentColor" className={colorClass} />
          )}
          {points.length > 1 && (
            <circle
              cx={points[points.length - 1].x}
              cy={points[points.length - 1].y}
              r="6"
              fill="currentColor"
              className={colorClass}
            />
          )}
        </svg>
        <div className="flex items-center justify-between text-light-on-surface-variant">
          {["Jan", "Apr", "Jul", "Oct", "Dec"].map((m) => (
            <span key={m} className="font-label text-label-md">
              {m}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function EventIcon({ tone, icon }: { tone: TimelineEvent["tone"]; icon: string }) {
  const bg =
    tone === "success"
      ? "bg-light-success-container text-light-on-success-container"
      : tone === "warning"
        ? "bg-light-warning-container text-light-on-warning-container"
        : "bg-light-surface-container-low text-light-secondary";
  return (
    <span className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${bg}`} aria-hidden="true">
      <span className="material-symbols-outlined text-title-lg" style={{ fontVariationSettings: "'FILL' 1" }}>
        {icon}
      </span>
    </span>
  );
}

function Timeline({ events }: { events: TimelineEvent[] }) {
  return (
    <ol className="flex flex-col gap-gutter-md">
      {events.map((e) => (
        <li
          key={e.title}
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex items-start gap-gutter-md"
        >
          <EventIcon tone={e.tone} icon={e.icon} />
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">{e.date}</span>
            <h3 className="font-title text-title-md text-light-on-surface">{e.title}</h3>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">{e.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function ScoreHistoryClient({ group }: { group: Group }) {
  const [view, setView] = useState<"group" | "my">("group");
  const groupHistory = group.groupScoreHistory ?? [];
  const myHistory = group.myScoreHistory ?? [];
  const groupRange =
    groupHistory.length > 0 ? `${groupHistory[0].score} → ${groupHistory[groupHistory.length - 1].score}` : "—";
  const myRange = myHistory.length > 0 ? `${myHistory[0].score} → ${myHistory[myHistory.length - 1].score}` : "—";

  return (
    <div className="min-h-screen flex flex-col bg-light-surface">
      <header className="bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-4xl mx-auto px-page-margin md:px-gutter-xl py-gutter-md md:py-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm">
            <BackLink href={`/groups/${group.id}/score`} label="Back to score" />
            <Brand />
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-headline-lg text-light-on-surface text-balance">Score history</h1>
            <p className="font-body text-body-md text-light-on-surface-variant">{group.name} — Last 12 months</p>
          </div>

          <div
            role="tablist"
            aria-label="Choose score history view"
            className="inline-grid grid-cols-2 w-full sm:w-80 p-1 rounded-full bg-light-surface-container border border-light-outline-variant"
          >
            <button
              type="button"
              role="tab"
              aria-selected={view === "group"}
              onClick={() => setView("group")}
              className={
                view === "group"
                  ? "min-h-11 px-gutter-md py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md inline-flex items-center justify-center transition-colors duration-state-change ease-state-change"
                  : "min-h-11 px-gutter-md py-2 rounded-full text-light-on-surface font-label text-label-md inline-flex items-center justify-center hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change"
              }
            >
              Group view
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={view === "my"}
              onClick={() => setView("my")}
              className={
                view === "my"
                  ? "min-h-11 px-gutter-md py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md inline-flex items-center justify-center transition-colors duration-state-change ease-state-change"
                  : "min-h-11 px-gutter-md py-2 rounded-full text-light-on-surface font-label text-label-md inline-flex items-center justify-center hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change"
              }
            >
              My view
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-4xl mx-auto px-page-margin md:px-gutter-xl py-gutter-lg md:py-gutter-xl flex flex-col gap-gutter-xl">
        {view === "group" ? (
          <div className="flex flex-col gap-gutter-xl">
            <section
              aria-label="12-month group score chart"
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md"
            >
              <div className="flex items-baseline justify-between gap-gutter-sm">
                <h2 className="font-headline text-title-lg text-light-on-surface">Group score trend</h2>
                <span className="font-mono text-mono-md text-light-primary tabular-nums">{groupRange}</span>
              </div>
              <LineChart
                data={groupHistory}
                colorClass="text-light-primary"
                ariaLabel={`Line chart showing group score moving from ${groupRange}`}
              />
              <p className="font-body text-body-md text-light-on-surface bg-light-surface-container-low rounded-md px-gutter-md py-gutter-sm text-pretty">
                Your score improved after 3 consecutive on-time repayment cycles.
              </p>
            </section>

            <section aria-labelledby="group-events-heading" className="flex flex-col gap-gutter-md">
              <h2 id="group-events-heading" className="font-headline text-headline-md text-light-on-surface">
                Key events
              </h2>
              <Timeline events={group.groupTimeline ?? []} />
            </section>
          </div>
        ) : (
          <div className="flex flex-col gap-gutter-xl">
            <section
              aria-label="12-month individual score chart"
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md"
            >
              <div className="flex items-baseline justify-between gap-gutter-sm">
                <h2 className="font-headline text-title-lg text-light-on-surface">My score trend</h2>
                <span className="font-mono text-mono-md text-light-secondary tabular-nums">{myRange}</span>
              </div>
              <LineChart
                data={myHistory}
                colorClass="text-light-secondary"
                ariaLabel={`Line chart showing individual score moving from ${myRange}`}
              />
              <p className="font-body text-body-md text-light-on-surface bg-light-surface-container-low rounded-md px-gutter-md py-gutter-sm text-pretty">
                Your individual score rose steadily with 6 months of on-time savings.
              </p>
            </section>

            <section aria-labelledby="my-events-heading" className="flex flex-col gap-gutter-md">
              <h2 id="my-events-heading" className="font-headline text-headline-md text-light-on-surface">
                Key events
              </h2>
              <Timeline events={group.myTimeline ?? []} />
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
