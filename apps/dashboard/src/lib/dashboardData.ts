import { supabase } from "./supabaseClient";
import {
  mockFeedbackSummary,
  mockRouteUsage,
  mockKpis,
  mockModeShare,
  mockRidershipTrend,
  type RouteUsage,
} from "../data/mockAnalytics";

export type DashboardData = {
  kpis: typeof mockKpis;
  modeShare: typeof mockModeShare;
  ridershipTrend: typeof mockRidershipTrend;
  feedback: typeof mockFeedbackSummary;
  routes: RouteUsage[];
};

export const getDashboardData = async (): Promise<DashboardData> => {
  if (!supabase) {
    return {
      kpis: mockKpis,
      modeShare: mockModeShare,
      ridershipTrend: mockRidershipTrend,
      feedback: mockFeedbackSummary,
      routes: mockRouteUsage,
    };
  }

  const [
    { data: kpiRow },
    { data: modeRows },
    { data: trendRows },
    { data: feedbackRows },
    { data: routeRows },
  ] = await Promise.all([
      supabase.from("analytics_kpis").select("*").maybeSingle(),
      supabase.from("analytics_mode_share").select("mode, percentage"),
      supabase.from("analytics_weekly_ridership").select("week_label, total_points"),
      supabase.from("analytics_feedback_summary").select("category, reports"),
      supabase.from("analytics_route_usage").select(
        "route_id, route_name, usage_score, distance_km, coordinates",
      ),
    ]);

  return {
    kpis: {
      totalTrips: Number(kpiRow?.total_trips ?? mockKpis.totalTrips),
      activeUsers: Number(kpiRow?.active_users ?? mockKpis.activeUsers),
      co2SavedKg: Number(kpiRow?.co2_saved_kg ?? mockKpis.co2SavedKg),
      rewardsRedeemed: Number(kpiRow?.rewards_redeemed ?? mockKpis.rewardsRedeemed),
    },
    modeShare:
      modeRows?.map((row) => ({
        label: String(row.mode),
        value: Number(row.percentage ?? 0),
      })) ?? mockModeShare,
    ridershipTrend:
      trendRows?.map((row) => ({
        week: String(row.week_label),
        value: Number(row.total_points ?? 0),
      })) ?? mockRidershipTrend,
    feedback:
      feedbackRows?.map((row) => ({
        category: String(row.category),
        count: Number(row.reports ?? 0),
        trend: "steady" as const,
      })) ?? mockFeedbackSummary,
    routes:
      routeRows?.map((row) => ({
        id: String(row.route_id),
        name: String(row.route_name),
        intensity: Number(row.usage_score ?? 0),
        distanceKm: Number(row.distance_km ?? 0),
        coordinates:
          (row.coordinates as Array<[number, number]> | null) ??
          mockRouteUsage[0]?.coordinates ??
          [],
      })) ?? mockRouteUsage,
  };
};

