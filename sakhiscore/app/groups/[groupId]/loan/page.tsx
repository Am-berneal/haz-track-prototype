import { notFound } from "next/navigation";
import { getGroup } from "@/lib/fixtures";
import { BackLink, Brand, LinkButton } from "@/components/ui";

const CHECKLIST = [
  { status: "ready" as const, title: "Score calculated", body: "Your group's score has been verified and is ready to share with a lender." },
  { status: "next" as const, title: "Talk to your bank or MFI", body: "Bring your estimated range and ask what documents they need." },
  { status: "pending" as const, title: "Loan disbursed", body: "Once approved, your loan amount and terms will appear here." },
];

export default async function LoanPage({ params }: { params: Promise<{ groupId: string }> }) {
  const { groupId } = await params;
  const group = getGroup(groupId);
  if (!group) notFound();

  return (
    <div className="min-h-screen flex flex-col bg-light-surface">
      <header className="max-w-2xl w-full mx-auto px-page-margin md:px-gutter-xl pt-gutter-lg pb-gutter-sm flex items-center justify-between gap-gutter-sm">
        <BackLink href={`/groups/${group.id}/score`} label="Back to score" />
        <Brand />
      </header>

      <main className="flex-1 max-w-2xl w-full mx-auto px-page-margin md:px-gutter-xl py-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg text-light-on-surface text-balance">Loan next steps</h1>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            Based on {group.name}&apos;s current score
          </p>
        </div>

        <section
          aria-label="Estimated loan range"
          className="bg-light-primary-container text-light-on-primary-container rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col items-center gap-gutter-sm text-center"
        >
          <span className="material-symbols-outlined text-display-lg-mobile" aria-hidden="true">
            account_balance
          </span>
          <span className="font-label text-label-lg">Estimated loan range</span>
          <span className="font-display text-display-lg-mobile md:text-display-lg tabular-nums">
            {group.estimatedLoanRange ?? "Not yet available"}
          </span>
          <p className="font-body text-body-md text-pretty max-w-sm">
            This is an estimate based on your group&apos;s score, not a guarantee from any lender.
          </p>
        </section>

        <section aria-label="Steps to apply" className="flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md text-light-on-surface">Your checklist</h2>
          <ol className="flex flex-col gap-gutter-md">
            {CHECKLIST.map((item) => (
              <li
                key={item.title}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex items-start gap-gutter-md"
              >
                <span
                  className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                    item.status === "ready"
                      ? "bg-light-success-container text-light-on-success-container"
                      : item.status === "next"
                        ? "bg-light-secondary text-light-on-secondary"
                        : "bg-light-surface-container text-light-on-surface-variant"
                  }`}
                  aria-hidden="true"
                >
                  <span className="material-symbols-outlined text-title-lg">
                    {item.status === "ready" ? "check_circle" : item.status === "next" ? "arrow_forward" : "schedule"}
                  </span>
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <div className="flex items-center gap-gutter-sm">
                    <h3 className="font-title text-title-md text-light-on-surface">{item.title}</h3>
                    {item.status === "next" && (
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md">
                        Up next
                      </span>
                    )}
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <div className="pb-gutter-lg">
          <LinkButton href={`/groups/${group.id}/ask`} icon="help">
            Have a question about this?
          </LinkButton>
        </div>
      </main>
    </div>
  );
}
