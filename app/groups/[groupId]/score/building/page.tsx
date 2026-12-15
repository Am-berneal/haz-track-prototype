import { notFound } from "next/navigation";
import { getGroup } from "@/lib/fixtures";
import { BackLink, Brand, LinkButton } from "@/components/ui";

export default async function ScoreBuildingPage({
  params,
}: {
  params: Promise<{ groupId: string }>;
}) {
  const { groupId } = await params;
  const group = getGroup(groupId);
  if (!group) notFound();

  const completed = group.cyclesCompleted ?? 0;
  const needed = group.cyclesNeeded ?? 2;
  const fraction = needed > 0 ? Math.min(1, completed / needed) : 0;
  const widthClass =
    fraction >= 1 ? "w-full" : fraction >= 0.5 ? "w-6/12" : fraction > 0 ? "w-3/12" : "w-0";

  return (
    <div className="min-h-screen flex flex-col bg-light-surface">
      <header className="max-w-2xl w-full mx-auto px-page-margin md:px-gutter-xl pt-gutter-lg pb-gutter-sm flex items-center justify-between gap-gutter-sm">
        <BackLink href="/home" label="All groups" />
        <Brand />
      </header>

      <main className="flex-1 w-full max-w-2xl mx-auto px-page-margin md:px-gutter-xl py-gutter-lg flex flex-col items-center justify-center text-center gap-gutter-xl">
        <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-full bg-light-surface-container-low text-light-on-surface font-label text-label-md">
          <span className="material-symbols-outlined text-title-lg text-light-secondary" aria-hidden="true">
            group
          </span>
          <span>
            {group.name} • {group.memberCount} members
          </span>
        </span>

        <div
          className="w-48 h-48 rounded-full bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center"
          role="img"
          aria-label="Abstract illustration of a growing plant sprout"
        >
          <svg className="w-36 h-36" viewBox="0 0 160 160" fill="none" aria-hidden="true">
            <circle cx="80" cy="76" r="52" fill="currentColor" className="text-light-surface-container" />
            <path d="M36 122 C44 104, 116 104, 124 122 Z" fill="currentColor" className="text-light-secondary" />
            <path d="M80 108 L80 54" stroke="currentColor" strokeWidth="8" strokeLinecap="round" className="text-light-primary" />
            <path
              d="M80 82 C60 82, 48 68, 50 52 C66 52, 78 64, 80 82 Z"
              fill="currentColor"
              className="text-light-primary"
            />
            <path
              d="M80 68 C100 68, 112 54, 110 38 C94 38, 82 50, 80 68 Z"
              fill="currentColor"
              className="text-light-tertiary-container"
            />
          </svg>
        </div>

        <div className="flex flex-col items-center gap-gutter-sm max-w-md">
          <h1 className="font-headline text-headline-lg text-light-on-surface text-balance">
            Your group&apos;s score is still building
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            We need at least {needed} repayment cycles to calculate a fair score. Check back soon.
          </p>
        </div>

        <section
          aria-label="Score building progress"
          className="w-full max-w-md bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md text-left"
        >
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-title text-title-md text-light-on-surface tabular-nums">
              {completed} of {needed} cycles completed
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-light-surface-container-low text-light-secondary font-label text-label-md">
              On track
            </span>
          </div>

          <div
            className="w-full h-3 rounded-full bg-light-surface-container-highest overflow-hidden"
            role="progressbar"
            aria-label={`${completed} of ${needed} repayment cycles completed`}
            aria-valuemin={0}
            aria-valuemax={needed}
            aria-valuenow={completed}
          >
            <div className={`h-full rounded-full bg-light-primary ${widthClass}`} />
          </div>

          <div className="grid grid-cols-2 gap-gutter-sm">
            <div className="flex items-center gap-gutter-xs p-gutter-sm rounded-md bg-light-surface-container-low">
              <span
                className="material-symbols-outlined text-title-lg text-light-success shrink-0"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                check_circle
              </span>
              <span className="font-label text-label-md text-light-on-surface">Cycle 1 done</span>
            </div>
            <div className="flex items-center gap-gutter-xs p-gutter-sm rounded-md bg-light-surface-container">
              <span className="material-symbols-outlined text-title-lg text-light-secondary shrink-0" aria-hidden="true">
                pending
              </span>
              <span className="font-label text-label-md text-light-on-surface-variant">Cycle 2 active</span>
            </div>
          </div>
        </section>

        <div className="w-full flex justify-center pb-gutter-lg">
          <LinkButton href={`/groups/${group.id}/how-it-works`} icon="arrow_forward">
            Learn how scoring works
          </LinkButton>
        </div>
      </main>
    </div>
  );
}
