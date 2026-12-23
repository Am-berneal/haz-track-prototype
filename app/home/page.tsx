"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { GROUPS } from "@/lib/fixtures";
import { Badge } from "@/components/ui";

export default function HomePage() {
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return GROUPS;
    return GROUPS.filter((g) => g.name.toLowerCase().includes(q));
  }, [query]);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface">
      <header className="bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-4xl mx-auto px-page-margin md:px-gutter-xl py-gutter-lg md:py-gutter-xl flex flex-col gap-gutter-sm">
          <div className="flex items-center gap-gutter-md">
            <div className="w-12 h-12 rounded-lg bg-light-secondary text-light-on-secondary flex items-center justify-center shrink-0">
              <span
                className="material-symbols-outlined text-headline-md"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                diversity_3
              </span>
            </div>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-primary">
              SakhiScore
            </h1>
          </div>
          <p className="font-body text-body-lg text-light-on-surface text-pretty max-w-prose">
            Fair credit scores for your SHG, explained in your language
          </p>
        </div>
      </header>

      <main className="flex-1 w-full max-w-4xl mx-auto px-page-margin md:px-gutter-xl pt-gutter-lg pb-28 flex flex-col gap-gutter-lg">
        <section aria-label="Find your self-help group" className="flex flex-col gap-gutter-sm">
          <label htmlFor="shg-search-input" className="font-title text-title-md text-light-on-surface">
            Find your Self-Help Group
          </label>
          <form
            role="search"
            onSubmit={(e) => e.preventDefault()}
            className="w-full flex items-center gap-gutter-sm bg-light-surface-container-lowest border-2 border-light-outline-variant rounded-md px-gutter-md min-h-14 focus-within:border-light-primary transition-colors duration-state-change ease-state-change"
          >
            <span className="material-symbols-outlined text-title-lg text-light-on-surface-variant shrink-0" aria-hidden="true">
              search
            </span>
            <input
              id="shg-search-input"
              type="search"
              aria-label="Search for your self-help group"
              placeholder="Type your group name..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full border-0 bg-transparent p-0 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:ring-0 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Submit search"
              className="w-11 h-11 rounded-full bg-light-surface-container-low text-light-primary inline-flex items-center justify-center shrink-0 hover:bg-light-surface-variant focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </form>
        </section>

        <section aria-label="Self-help groups" className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm">
            <h2 className="font-headline text-headline-md text-light-on-surface">Your groups</h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              <span className="font-mono text-mono-md tabular-nums">{visible.length}</span> groups
            </p>
          </div>

          {visible.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md md:gap-gutter-lg items-stretch">
              {visible.map((g) => (
                <article
                  key={g.id}
                  className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-lg"
                >
                  <header className="flex flex-col gap-gutter-sm">
                    <div className="flex items-start justify-between gap-gutter-sm">
                      <h3 className="font-headline text-title-lg text-light-on-surface text-balance">
                        {g.name}
                      </h3>
                      <Badge tone={g.status === "scored" ? "success" : "warning"} icon={g.status === "scored" ? "check_circle" : undefined}>
                        {g.status === "scored" ? "Score ready" : "Needs more data"}
                      </Badge>
                    </div>
                    <p className="font-body text-body-md text-light-on-surface-variant flex items-center gap-gutter-xs">
                      <span className="material-symbols-outlined text-title-lg text-light-secondary" aria-hidden="true">
                        group
                      </span>
                      <span>
                        <span className="font-mono text-mono-md tabular-nums">{g.memberCount}</span> members
                      </span>
                    </p>
                  </header>
                  <footer>
                    <Link
                      href={`/groups/${g.id}`}
                      className="w-full min-h-14 px-gutter-lg py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg inline-flex items-center justify-center gap-gutter-sm hover:bg-light-primary-container active:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                    >
                      Select your group
                    </Link>
                  </footer>
                </article>
              ))}
            </div>
          ) : (
            <div className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col items-start gap-gutter-md">
              <p className="font-body text-body-md text-light-on-surface text-pretty">
                No group found with that name. Try another word or clear your search.
              </p>
              <button
                type="button"
                onClick={() => setQuery("")}
                className="min-h-12 px-gutter-lg py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg inline-flex items-center justify-center hover:bg-light-primary-container transition-colors duration-state-change ease-state-change"
              >
                Show all groups
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
