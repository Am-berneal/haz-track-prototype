import { notFound } from "next/navigation";
import { getGroup } from "@/lib/fixtures";
import { BackLink, Brand, LinkButton } from "@/components/ui";

const CARDS = [
  {
    icon: "savings",
    title: "Monthly savings",
    body: "Saving the same amount every month, on time, shows your group is steady and reliable.",
  },
  {
    icon: "event_available",
    title: "On-time repayments",
    body: "Repaying loans by their due date, cycle after cycle, is the single biggest factor in your score.",
  },
  {
    icon: "groups",
    title: "Joint liability",
    body: "Because your group shares responsibility, every member's repayments affect the whole group's score.",
  },
  {
    icon: "trending_up",
    title: "Consistency over time",
    body: "A steady pattern over many months matters more than any single good or bad month.",
  },
];

export default async function HowItWorksPage({
  params,
}: {
  params: Promise<{ groupId: string }>;
}) {
  const { groupId } = await params;
  const group = getGroup(groupId);
  if (!group) notFound();

  return (
    <div className="min-h-screen flex flex-col bg-light-surface">
      <header className="max-w-3xl w-full mx-auto px-page-margin md:px-gutter-xl pt-gutter-lg pb-gutter-sm flex items-center justify-between gap-gutter-sm">
        <BackLink href={`/groups/${group.id}/score`} label="Back to score" />
        <Brand />
      </header>

      <main className="flex-1 max-w-3xl w-full mx-auto px-page-margin md:px-gutter-xl py-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-xs text-center">
          <h1 className="font-headline text-headline-lg text-light-on-surface text-balance">
            How your score works
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            No hidden formulas — just these four things
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
          {CARDS.map((c) => (
            <section
              key={c.title}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm"
            >
              <span className="w-12 h-12 rounded-full bg-light-tertiary-container text-light-on-tertiary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  {c.icon}
                </span>
              </span>
              <h2 className="font-title text-title-lg text-light-on-surface">{c.title}</h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">{c.body}</p>
            </section>
          ))}
        </div>

        <footer className="flex flex-col sm:flex-row items-center justify-center gap-gutter-md pb-gutter-lg">
          <LinkButton href={`/groups/${group.id}/score`} icon="check">
            Got it
          </LinkButton>
          <LinkButton href={`/groups/${group.id}/ask`} variant="outline" icon="help">
            Ask us
          </LinkButton>
        </footer>
      </main>
    </div>
  );
}
