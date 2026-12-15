"use client";

import { useState } from "react";
import { Group, Member } from "@/lib/types";
import { BackLink, Brand, Button } from "@/components/ui";

type EntryType = "savings" | "repayment";

export default function RecordClient({ group }: { group: Group }) {
  const members: Member[] = group.members ?? [];
  const [entryType, setEntryType] = useState<EntryType>("repayment");
  const [memberId, setMemberId] = useState(members[0]?.id ?? "");
  const [amount, setAmount] = useState("");
  const [onTime, setOnTime] = useState(true);
  const [note, setNote] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const isValid = memberId !== "" && Number(amount) > 0;

  function submit() {
    if (!isValid) return;
    // Prototype: no backend — this confirms the entry was captured, matching the
    // project's fixture-data-only approach. In a real app this would POST to a
    // ledger and recompute the group/individual score from the new record.
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="min-h-screen flex flex-col bg-light-surface">
        <header className="max-w-md w-full mx-auto px-page-margin md:px-gutter-xl pt-gutter-lg pb-gutter-sm flex items-center justify-between gap-gutter-sm">
          <Brand />
        </header>
        <main className="flex-1 max-w-md w-full mx-auto px-page-margin md:px-gutter-xl py-gutter-lg flex flex-col items-center text-center gap-gutter-xl">
          <span
            className="w-20 h-20 rounded-full bg-light-success-container text-light-on-success-container flex items-center justify-center"
            role="img"
            aria-label="Entry recorded"
          >
            <span
              className="material-symbols-outlined text-headline-lg"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              check_circle
            </span>
          </span>
          <div className="flex flex-col gap-gutter-sm">
            <h1 className="font-headline text-headline-lg text-light-on-surface text-balance">Entry recorded</h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              This {entryType === "savings" ? "savings" : "repayment"} entry has been added to {group.name}&apos;s
              ledger. Scores update after each cycle closes.
            </p>
          </div>
          <div className="w-full flex flex-col sm:flex-row gap-gutter-sm justify-center">
            <Button
              variant="outline"
              onClick={() => {
                setSubmitted(false);
                setAmount("");
                setNote("");
              }}
              icon="add"
            >
              Record another
            </Button>
          </div>
          <BackLink href={`/groups/${group.id}`} label="Back to group" />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-light-surface">
      <header className="max-w-md w-full mx-auto px-page-margin md:px-gutter-xl pt-gutter-lg pb-gutter-sm flex items-center justify-between gap-gutter-sm">
        <BackLink href={`/groups/${group.id}`} label="Back to group" />
        <Brand />
      </header>

      <main className="flex-1 max-w-md w-full mx-auto px-page-margin md:px-gutter-xl py-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg text-light-on-surface text-balance">Record an entry</h1>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            For {group.name} — treasurer use
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Entry type"
          className="inline-grid grid-cols-2 w-full p-1 rounded-full bg-light-surface-container border border-light-outline-variant"
        >
          <button
            type="button"
            role="tab"
            aria-selected={entryType === "repayment"}
            onClick={() => setEntryType("repayment")}
            className={
              entryType === "repayment"
                ? "min-h-11 px-gutter-md py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md inline-flex items-center justify-center transition-colors duration-state-change ease-state-change"
                : "min-h-11 px-gutter-md py-2 rounded-full text-light-on-surface font-label text-label-md inline-flex items-center justify-center hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change"
            }
          >
            Loan repayment
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={entryType === "savings"}
            onClick={() => setEntryType("savings")}
            className={
              entryType === "savings"
                ? "min-h-11 px-gutter-md py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md inline-flex items-center justify-center transition-colors duration-state-change ease-state-change"
                : "min-h-11 px-gutter-md py-2 rounded-full text-light-on-surface font-label text-label-md inline-flex items-center justify-center hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change"
            }
          >
            Monthly saving
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
          className="flex flex-col gap-gutter-lg"
        >
          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="member-select" className="font-title text-title-md text-light-on-surface">
              Member
            </label>
            {members.length > 0 ? (
              <select
                id="member-select"
                value={memberId}
                onChange={(e) => setMemberId(e.target.value)}
                className="w-full min-h-14 bg-light-surface-container-lowest border-2 border-light-outline-variant rounded-md px-gutter-md font-body text-body-lg text-light-on-surface focus:border-light-primary focus:ring-0 focus:outline-none transition-colors duration-state-change ease-state-change"
              >
                {members.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name}
                  </option>
                ))}
              </select>
            ) : (
              <p className="font-body text-body-md text-light-on-surface-variant">
                Member-level detail isn&apos;t loaded for this group in the prototype yet.
              </p>
            )}
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="amount-input" className="font-title text-title-md text-light-on-surface">
              Amount
            </label>
            <div className="flex items-center gap-gutter-sm bg-light-surface-container-lowest border-2 border-light-outline-variant rounded-md px-gutter-md min-h-14 focus-within:border-light-primary transition-colors duration-state-change ease-state-change">
              <span className="font-mono text-mono-md text-light-on-surface-variant shrink-0">₹</span>
              <input
                id="amount-input"
                type="number"
                inputMode="decimal"
                min={0}
                placeholder="0"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full border-0 bg-transparent p-0 font-body text-body-lg text-light-on-surface placeholder:text-light-on-surface-variant focus:ring-0 focus:outline-none tabular-nums"
              />
            </div>
          </div>

          {entryType === "repayment" && (
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-title text-title-md text-light-on-surface">Was it on time?</span>
              <div role="radiogroup" aria-label="Was it on time?" className="flex items-center gap-gutter-sm">
                <button
                  type="button"
                  role="radio"
                  aria-checked={onTime}
                  onClick={() => setOnTime(true)}
                  className={
                    onTime
                      ? "flex-1 min-h-12 px-gutter-md py-2 rounded-full bg-light-success-container text-light-on-success-container font-label text-label-lg inline-flex items-center justify-center transition-colors duration-state-change ease-state-change"
                      : "flex-1 min-h-12 px-gutter-md py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-lg inline-flex items-center justify-center hover:bg-light-surface-container transition-colors duration-state-change ease-state-change"
                  }
                >
                  On time
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={!onTime}
                  onClick={() => setOnTime(false)}
                  className={
                    !onTime
                      ? "flex-1 min-h-12 px-gutter-md py-2 rounded-full bg-light-warning-container text-light-on-warning-container font-label text-label-lg inline-flex items-center justify-center transition-colors duration-state-change ease-state-change"
                      : "flex-1 min-h-12 px-gutter-md py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-lg inline-flex items-center justify-center hover:bg-light-surface-container transition-colors duration-state-change ease-state-change"
                  }
                >
                  Late
                </button>
              </div>
            </div>
          )}

          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="note-input" className="font-title text-title-md text-light-on-surface">
              Note (optional)
            </label>
            <textarea
              id="note-input"
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Anything the group should remember about this entry..."
              className="w-full resize-none bg-light-surface-container-lowest border-2 border-light-outline-variant rounded-md p-gutter-md font-body text-body-lg text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-0 focus:outline-none transition-colors duration-state-change ease-state-change"
            />
          </div>

          <Button type="submit" icon="check" disabled={!isValid}>
            Save entry
          </Button>
        </form>
      </main>
    </div>
  );
}
