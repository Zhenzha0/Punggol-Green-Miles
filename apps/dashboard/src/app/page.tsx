import { KpiCard } from "../components/KpiCard";
import { ModeShareChart } from "../components/ModeShareChart";
import { WeeklyTrendChart } from "../components/WeeklyTrendChart";
import { FeedbackTable } from "../components/FeedbackTable";
import { MobilityMap } from "../components/MobilityMap";
import { HotspotList } from "../components/HotspotList";
import { getDashboardData } from "../lib/dashboardData";

export default async function DashboardPage() {
  const { kpis, modeShare, ridershipTrend, feedback, routes } = await getDashboardData();

  return (
    <main className="min-h-screen bg-gradient-to-b from-emerald-50 via-emerald-100/60 to-emerald-50 px-8 py-10 text-emerald-950">
      <header className="mx-auto flex max-w-6xl flex-col gap-4 pb-8">
        <span className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-700/70">
          Punggol “Green Miles” Programme
        </span>
        <h1 className="text-4xl font-semibold text-emerald-950">
          Mobility intelligence for LTA & MOT strategy teams
        </h1>
        <p className="max-w-3xl text-lg text-emerald-900/70">
          Analyse first & last mile movements, identify network gaps, and prioritize sustainable
          infrastructure investments powered by anonymised Green Miles trip data.
        </p>
        <div className="flex flex-wrap gap-3">
          <span className="rounded-full bg-white/60 px-4 py-1 text-sm font-medium text-emerald-800 shadow">
            Real-time ingestion via Supabase
          </span>
          <span className="rounded-full bg-white/60 px-4 py-1 text-sm font-medium text-emerald-800 shadow">
            Mapbox map matching & LTA DataMall integration
          </span>
          <span className="rounded-full bg-white/60 px-4 py-1 text-sm font-medium text-emerald-800 shadow">
            Multi-modal transport analytics
          </span>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          title="Total trips captured"
          value={kpis.totalTrips.toLocaleString()}
          changeLabel="+12% vs previous month"
          accent="forest"
          icon={<span>🛣️</span>}
        />
        <KpiCard
          title="Active commuters"
          value={kpis.activeUsers.toLocaleString()}
          changeLabel="+8% new sign-ups"
          accent="sage"
          icon={<span>🧑‍🦽</span>}
        />
        <KpiCard
          title="CO₂ averted"
          value={`${kpis.co2SavedKg.toLocaleString()} kg`}
          changeLabel="Equivalent to 120 new trees"
          accent="mint"
          icon={<span>🌿</span>}
        />
        <KpiCard
          title="Rewards redeemed"
          value={kpis.rewardsRedeemed.toLocaleString()}
          changeLabel="Transit + lifestyle partners"
          accent="sage"
          icon={<span>🎁</span>}
        />
      </section>

      <section className="mx-auto mt-10 grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-5">
        <div className="rounded-3xl border border-emerald-900/10 bg-white/70 p-6 shadow-emerald-900/5 lg:col-span-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-emerald-950">Ridership trend</h2>
              <p className="text-sm text-emerald-900/60">
                Weekly accumulation of Green Miles across tracked journeys
              </p>
            </div>
            <button className="rounded-full bg-emerald-900/10 px-4 py-1 text-sm font-medium text-emerald-900 hover:bg-emerald-900/15">
              View detail
            </button>
          </div>
          <div className="mt-6">
            <WeeklyTrendChart data={ridershipTrend} />
          </div>
        </div>

        <div className="rounded-3xl border border-emerald-900/10 bg-white/70 p-6 shadow-emerald-900/5 lg:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-emerald-950">Mode share</h2>
              <p className="text-sm text-emerald-900/60">
                Split of tracked trips by transport mode (rolling 30 days)
              </p>
            </div>
          </div>
          <div className="mt-6">
            <ModeShareChart data={modeShare} />
          </div>
          <ul className="mt-2 space-y-2 text-sm text-emerald-900/70">
            {modeShare.map((item) => (
              <li key={item.label} className="flex justify-between rounded-xl bg-emerald-100/40 px-4 py-2">
                <span className="font-medium text-emerald-900">{item.label}</span>
                <span>{item.value}%</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto mt-10 grid max-w-6xl grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <MobilityMap routes={routes} />
        </div>
        <div className="flex flex-col gap-6">
          <HotspotList data={routes} />
          <FeedbackTable rows={feedback} />
        </div>
      </section>
    </main>
  );
}
