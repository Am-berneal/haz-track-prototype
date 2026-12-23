"use client";

import { useEffect, useState, use as usePromise } from "react";
import Link from "next/link";
import {
  doAssign,
  doClose,
  doReopen,
  doSubmitFix,
  getAgencies,
  getReport,
} from "@/lib/apiClient";
import { Agency, HazardReport } from "@/lib/types";
import { StatusBadge } from "@/components/StatusBadge";

const FIX_PLACEHOLDER = "/fixtures/fix-placeholder.svg";

export default function ReportDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = usePromise(params);
  const [report, setReport] = useState<HazardReport | null | undefined>(undefined);
  const [reopenReason, setReopenReason] = useState("");
  const [fixNote, setFixNote] = useState("");
  const [actionError, setActionError] = useState<string | null>(null);
  const [agencies, setAgencies] = useState<Agency[]>([]);

  async function refresh() {
    const r = await getReport(id);
    setReport(r ?? null);
  }

  useEffect(() => {
    // Bootstrapping client state from the real backend (app/api/*) on mount
    // — the documented exception to "don't setState in effects".
     
    getAgencies().then(setAgencies);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (report === undefined) return null;
  if (report === null) {
    return (
      <main className="max-w-2xl mx-auto px-4 py-8">
        <p>Report not found.</p>
        <Link href="/" className="text-sm underline">
          Back to dashboard
        </Link>
      </main>
    );
  }

  const agencyName = agencies.find((a) => a.id === report.agencyId)?.name ?? report.agencyId;

  async function runAction(fn: () => Promise<unknown>) {
    setActionError(null);
    try {
      await fn();
      await refresh();
    } catch (e) {
      setActionError(e instanceof Error ? e.message : "Something went wrong.");
    }
  }

  return (
    <main className="max-w-2xl mx-auto px-4 py-8 w-full animate-fade-up">
      <Link href="/" className="text-sm text-maroon-700 font-medium hover:underline">
        ← Back to dashboard
      </Link>

      <div className="hover-lift mt-3 flex items-start justify-between gap-3 bg-white rounded-xl border border-neutral-200 shadow-sm px-5 py-4">
        <div>
          <h1 className="text-xl font-semibold">{report.locationLabel}</h1>
          <p className="text-sm text-neutral-500">{agencyName}</p>
        </div>
        <StatusBadge status={report.status} />
      </div>

      {report.reopenCount > 0 && (
        <div className="mt-3 rounded-lg overflow-hidden border border-maroon-600/30 shadow-sm">
          <div className="bg-gradient-to-r from-maroon-700 to-maroon-600 text-white text-sm px-4 py-3 flex items-start gap-2.5">
            <span className="text-gold-300 text-lg leading-none">⚠</span>
            <span>
              This report has been reopened <strong className="text-gold-300">{report.reopenCount}×</strong> — the
              agency marked it closed before, and the public disputed it each time. This count is
              permanent and visible on {agencyName}&rsquo;s public record.
            </span>
          </div>
        </div>
      )}

      <div className="mt-4 bg-white rounded-xl border border-neutral-200 shadow-sm p-5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={report.photoUrl} alt="Hazard" className="rounded-lg border border-neutral-200 max-h-80 w-full object-cover" />
        <p className="mt-3 text-sm">{report.description}</p>
        <p className="mt-1 text-xs text-neutral-500">
          {report.lat.toFixed(4)}, {report.lng.toFixed(4)} · Reported {new Date(report.reportedAt).toLocaleString()}
        </p>
      </div>

      <section className="mt-4 bg-white rounded-xl border border-neutral-200 shadow-sm p-5">
        <h2 className="text-sm font-bold uppercase tracking-wide text-maroon-700 mb-3">
          History
        </h2>
        <ol className="space-y-3">
          {report.history.map((h, i) => (
            <li
              key={i}
              className={`text-sm border-l-[3px] pl-3 ${
                h.status === "reopened" ? "border-maroon-500" : "border-gold-400"
              }`}
            >
              <div className="flex items-center gap-2">
                <StatusBadge status={h.status} />
                <span className="text-xs text-neutral-500">{new Date(h.at).toLocaleString()}</span>
              </div>
              {h.note && <p className="text-neutral-700 mt-0.5">{h.note}</p>}
              {h.photoUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={h.photoUrl} alt="Status evidence" className="mt-1 rounded border border-neutral-200 max-h-32" />
              )}
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-4 bg-white rounded-xl border border-neutral-200 shadow-sm p-5">
        <h2 className="text-sm font-bold uppercase tracking-wide text-maroon-700 mb-3">
          Actions
        </h2>
        {actionError && <p className="text-sm text-maroon-700 font-medium mb-2">{actionError}</p>}

        {(report.status === "reported" || report.status === "reopened") && (
          <button
            onClick={() => runAction(() => doAssign(report.id))}
            className="px-3.5 py-1.5 bg-sky-600 text-white rounded-md text-sm font-medium hover:bg-sky-700 shadow transition-all hover:shadow-md active:scale-95"
          >
            {report.status === "reopened" ? "Re-assign to agency" : "Assign to agency"}
          </button>
        )}

        {report.status === "assigned" && (
          <div className="space-y-2 max-w-sm">
            <p className="text-xs text-neutral-500">
              Simulating the agency&rsquo;s field engineer submitting proof of fix (a photo is
              mandatory — self-attestation without evidence is exactly what this prototype
              removes).
            </p>
            <input
              value={fixNote}
              onChange={(e) => setFixNote(e.target.value)}
              placeholder="Note on the fix (optional)"
              className="w-full border border-neutral-300 rounded-md px-3 py-1.5 text-sm focus:border-gold-500 focus:outline-none"
            />
            <button
              onClick={() => runAction(() => doSubmitFix(report.id, FIX_PLACEHOLDER, fixNote || undefined))}
              className="px-3.5 py-1.5 bg-gold-600 text-white rounded-md text-sm font-medium hover:bg-gold-700 shadow transition-all hover:shadow-md active:scale-95"
            >
              Submit fix with photo
            </button>
          </div>
        )}

        {report.status === "fix_submitted" && (
          <button
            onClick={() => runAction(() => doClose(report.id))}
            className="px-3.5 py-1.5 bg-emerald-600 text-white rounded-md text-sm font-medium hover:bg-emerald-700 shadow transition-all hover:shadow-md active:scale-95"
          >
            Verify &amp; close
          </button>
        )}

        {report.status === "closed" && (
          <div className="space-y-2 max-w-sm bg-maroon-50 border border-maroon-100 rounded-lg p-3">
            <p className="text-xs text-neutral-600">
              If the hazard is actually still there, anyone can dispute this closure. Doing so is
              permanent on the record — it doesn&rsquo;t just quietly reopen like a normal
              support ticket.
            </p>
            <input
              value={reopenReason}
              onChange={(e) => setReopenReason(e.target.value)}
              placeholder="Why isn't this actually fixed?"
              className="w-full border border-maroon-200 rounded-md px-3 py-1.5 text-sm focus:border-maroon-500 focus:outline-none"
            />
            <button
              onClick={() => runAction(() => doReopen(report.id, reopenReason))}
              className="px-3.5 py-1.5 bg-maroon-700 text-white rounded-md text-sm font-semibold hover:bg-maroon-800 shadow transition-all hover:shadow-md active:scale-95"
            >
              Dispute this closure
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
