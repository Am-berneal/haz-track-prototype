import Link from "next/link";
import { HazardReport } from "@/lib/types";
import { StatusBadge } from "./StatusBadge";

const CATEGORY_LABELS: Record<string, string> = {
  missing_footpath: "Missing footpath",
  blocked_crossing: "Blocked crossing",
  no_streetlight: "No streetlight",
  damaged_road: "Damaged road",
  missing_signage: "Missing signage",
};

export function ReportCard({ report, agencyName }: { report: HazardReport; agencyName: string }) {
  const disputed = report.reopenCount > 0;
  return (
    <Link
      href={`/report/${report.id}`}
      className={`hover-lift block rounded-lg p-4 bg-white transition-colors border-l-4 ${
        disputed
          ? "border-l-maroon-600 border border-maroon-100 hover:border-maroon-300"
          : "border-l-transparent border border-neutral-200 hover:border-gold-400"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-xs text-neutral-500">{CATEGORY_LABELS[report.category] ?? report.category}</div>
          <div className="font-medium">{report.locationLabel}</div>
        </div>
        <StatusBadge status={report.status} />
      </div>
      <p className="text-sm text-neutral-600 mt-2 line-clamp-2">{report.description}</p>
      <div className="flex items-center justify-between mt-3 text-xs text-neutral-500">
        <span>{agencyName}</span>
        {disputed && (
          <span className="font-semibold text-maroon-700">
            Reopened {report.reopenCount}× — closures disputed by public
          </span>
        )}
      </div>
    </Link>
  );
}
