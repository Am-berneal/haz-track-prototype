import { ReportStatus } from "@/lib/types";

const STYLES: Record<ReportStatus, string> = {
  reported: "bg-slate-200 text-slate-800 border border-slate-300",
  assigned: "bg-sky-100 text-sky-800 border border-sky-300",
  fix_submitted: "bg-gold-100 text-gold-700 border border-gold-300",
  closed: "bg-emerald-100 text-emerald-800 border border-emerald-300",
  reopened: "bg-maroon-100 text-maroon-700 border border-maroon-600/30 font-semibold",
};

const LABELS: Record<ReportStatus, string> = {
  reported: "Reported",
  assigned: "Assigned",
  fix_submitted: "Fix submitted",
  closed: "Closed",
  reopened: "Reopened — fix disputed",
};

export function StatusBadge({ status }: { status: ReportStatus }) {
  return (
    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${STYLES[status]}`}>
      {LABELS[status]}
    </span>
  );
}
