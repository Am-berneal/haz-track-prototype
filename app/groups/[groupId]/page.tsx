import { notFound } from "next/navigation";
import { getGroup } from "@/lib/fixtures";
import { BackLink, Brand, LinkButton } from "@/components/ui";

export default async function GroupDetailsPage({
  params,
}: {
  params: Promise<{ groupId: string }>;
}) {
  const { groupId } = await params;
  const group = getGroup(groupId);
  if (!group) notFound();

  const scoreHref =
    group.status === "scored" ? `/groups/${group.id}/score` : `/groups/${group.id}/score/building`;

  return (
    <div className="min-h-screen flex flex-col bg-light-surface">
      <header className="bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-4xl mx-auto px-page-margin md:px-gutter-xl py-gutter-md md:py-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm">
            <BackLink href="/home" label="All groups" />
            <Brand />
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-headline-lg text-light-on-surface text-balance">
              {group.name}
            </h1>
            <div className="flex flex-wrap items-center gap-gutter-md text-light-on-surface-variant">
              <p className="font-body text-body-md flex items-center gap-gutter-xs">
                <span className="material-symbols-outlined text-title-lg text-light-secondary" aria-hidden="true">
                  group
                </span>
                <span>
                  <span className="font-mono text-mono-md tabular-nums">{group.memberCount}</span> members
                </span>
              </p>
              <p className="font-body text-body-md flex items-center gap-gutter-xs">
                <span className="material-symbols-outlined text-title-lg text-light-secondary" aria-hidden="true">
                  calendar_today
                </span>
                <span>Active since {group.activeSince}</span>
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-4xl mx-auto px-page-margin md:px-gutter-xl pt-gutter-lg pb-28 flex flex-col gap-gutter-lg">
        {group.status === "scored" && group.groupRepaymentRate !== undefined && (
          <section aria-label="Group summary" className="grid grid-cols-2 gap-gutter-md">
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-xs">
              <span className="font-body text-body-md text-light-on-surface-variant">Group repayment rate</span>
              <span className="font-display text-display-lg-mobile text-light-primary tabular-nums">
                {group.groupRepaymentRate}
              </span>
            </div>
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-xs">
              <span className="font-body text-body-md text-light-on-surface-variant">Months active</span>
              <span className="font-display text-display-lg-mobile text-light-secondary tabular-nums">
                {group.monthsActive}
              </span>
            </div>
          </section>
        )}

        <section aria-labelledby="members-heading" className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm">
            <h2 id="members-heading" className="font-headline text-headline-md text-light-on-surface">
              Members
            </h2>
            <span className="font-body text-body-md text-light-on-surface-variant">
              Loans affect group score
            </span>
          </div>

          {group.members && group.members.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md items-stretch">
              {group.members.map((m) => (
                <article
                  key={m.id}
                  className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md"
                >
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <h3 className="font-headline text-title-lg text-light-on-surface">{m.name}</h3>
                    <div
                      className="flex items-center gap-gutter-xs shrink-0"
                      aria-label={`Score indicator: ${m.scoreLabel}`}
                    >
                      <span
                        className={`w-3 h-3 rounded-full ${
                          m.scoreLabel === "Strong" ? "bg-light-success" : "bg-light-warning"
                        }`}
                        aria-hidden="true"
                      />
                      <div className="w-12 h-2 rounded-full bg-light-surface-container-highest overflow-hidden" aria-hidden="true">
                        <div
                          className={`h-full rounded-full ${
                            m.scoreLabel === "Strong" ? "bg-light-success" : "bg-light-warning"
                          }`}
                          style={{ width: `${Math.round(m.scoreBarFraction * 100)}%` }}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-gutter-sm">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-light-surface-container-low text-light-on-surface font-label text-label-md">
                      Joint liability
                    </span>
                    <span className="font-body text-body-md text-light-on-surface-variant">
                      Loans affect group score
                    </span>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="font-body text-body-md text-light-on-surface-variant">
              Member-level detail isn&apos;t loaded for this group in the prototype yet — see{" "}
              {group.name}&apos;s score and timeline instead.
            </p>
          )}
        </section>
      </main>

      <div className="fixed bottom-5 right-5 left-5 sm:left-auto z-40 flex justify-end">
        <LinkButton href={scoreHref} icon="arrow_forward" className="shadow-lg">
          View full group score
        </LinkButton>
      </div>
    </div>
  );
}
