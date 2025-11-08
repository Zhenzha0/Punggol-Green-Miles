import { ReactNode } from "react";
import clsx from "clsx";

type Props = {
  title: string;
  value: string;
  changeLabel?: string;
  icon?: ReactNode;
  accent?: "forest" | "sage" | "mint";
};

const accentClasses: Record<NonNullable<Props["accent"]>, string> = {
  forest: "bg-emerald-900/10 text-emerald-900 border-emerald-900/20",
  sage: "bg-emerald-500/10 text-emerald-600 border-emerald-600/10",
  mint: "bg-emerald-300/10 text-emerald-500 border-emerald-300/10",
};

export const KpiCard = ({ title, value, changeLabel, icon, accent = "forest" }: Props) => {
  return (
    <div
      className={clsx(
        "rounded-2xl border backdrop-blur bg-white/70 shadow-sm shadow-emerald-900/5",
        "p-6 flex flex-col gap-3",
      )}
    >
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-emerald-900/70 uppercase tracking-wide">{title}</p>
        {icon ? (
          <span
            className={clsx(
              "inline-flex h-10 w-10 items-center justify-center rounded-full border text-lg",
              accentClasses[accent],
            )}
          >
            {icon}
          </span>
        ) : null}
      </div>
      <p className="text-4xl font-semibold text-emerald-950">{value}</p>
      {changeLabel ? (
        <span className="text-sm text-emerald-700/80">{changeLabel}</span>
      ) : null}
    </div>
  );
};

