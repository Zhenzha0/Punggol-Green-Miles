import type { RouteUsage } from "../data/mockAnalytics";

type Props = {
  data: RouteUsage[];
};

export const HotspotList = ({ data }: Props) => {
  return (
    <div className="rounded-2xl border border-emerald-900/10 bg-white/60 p-6 shadow-emerald-900/5">
      <h3 className="text-lg font-semibold text-emerald-950">Top Punggol Green Routes</h3>
      <p className="text-sm text-emerald-900/60">
        Line thickness and colour correspond to the Green Miles volume observed on each corridor.
      </p>
      <div className="mt-6 space-y-4">
        {data.map((item) => (
          <div key={item.id} className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-emerald-950">{item.name}</p>
              <p className="text-xs text-emerald-900/60">
                {(item.intensity * 100).toFixed(0)}% of tracked trips · {item.distanceKm.toFixed(1)} km
              </p>
            </div>
            <div className="h-2 w-32 rounded-full bg-emerald-900/10">
              <div
                className="h-2 rounded-full bg-gradient-to-r from-emerald-800 to-emerald-400"
                style={{ width: `${item.intensity * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

