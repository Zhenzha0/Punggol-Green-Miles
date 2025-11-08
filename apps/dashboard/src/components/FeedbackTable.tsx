import clsx from "clsx";

import type { FeedbackSummary } from "../data/mockAnalytics";

type Props = {
  rows: FeedbackSummary[];
};

const trendLabel: Record<FeedbackSummary["trend"], { label: string; className: string }> = {
  up: { label: "↑ Rising", className: "text-amber-600 bg-amber-100" },
  down: { label: "↓ Decreasing", className: "text-emerald-700 bg-emerald-100" },
  steady: { label: "→ Stable", className: "text-slate-600 bg-slate-100" },
};

export const FeedbackTable = ({ rows }: Props) => {
  return (
    <div className="rounded-2xl border border-emerald-900/10 bg-white/60 p-6 shadow-emerald-900/5">
      <div className="flex items-center justify-between pb-4">
        <div>
          <h3 className="text-lg font-semibold text-emerald-950">Feedback snapshot</h3>
          <p className="text-sm text-emerald-900/60">
            Categorised reports from Green Miles commuters this month
          </p>
        </div>
        <button className="rounded-full bg-emerald-900/10 px-4 py-1 text-sm font-medium text-emerald-900 hover:bg-emerald-900/15">
          Export CSV
        </button>
      </div>
      <div className="grid grid-cols-3 gap-4 text-sm font-medium text-emerald-900/70 uppercase">
        <span>Category</span>
        <span>Reports</span>
        <span>Trend</span>
      </div>
      <div className="mt-4 space-y-4">
        {rows.map((row) => (
          <div
            key={row.category}
            className="grid grid-cols-3 items-center gap-4 rounded-xl bg-white/70 px-4 py-3 shadow-inner shadow-emerald-50"
          >
            <span className="font-medium text-emerald-950">{row.category}</span>
            <span className="text-lg font-semibold text-emerald-900">{row.count}</span>
            <span
              className={clsx(
                "inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold",
                trendLabel[row.trend].className,
              )}
            >
              {trendLabel[row.trend].label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

