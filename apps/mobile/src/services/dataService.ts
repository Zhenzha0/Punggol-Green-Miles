import { demoChallenges, demoRewards, demoTrips, demoAnalytics } from "./demoData";
import { supabase, isSupabaseConfigured } from "../lib/supabaseClient";

export type TripRecord = {
  id: string;
  mode: "Walk" | "Cycle" | "Bus" | "MRT" | "Scooter";
  distanceKm: number;
  points: number;
  completedAt: string;
};

export type RewardRecord = {
  id: string;
  title: string;
  description: string;
  category?: string | null;
  cost: number;
};

export type ChallengeRecord = {
  id: string;
  title: string;
  description: string;
  progress: number;
  target: number;
  reward: number;
};

export type InsightsSummary = {
  totalTrips: number;
  totalUsers: number;
  averagePoints: number;
  weeklyTrend: Array<{ label: string; value: number }>;
  modeShare: Array<{ label: string; percentage: number }>;
};

const handleError = <T>(fallback: T, error?: unknown): T => {
  if (error) {
    console.warn("[DataService]", error);
  }
  return fallback;
};

export const fetchRecentTrips = async (): Promise<TripRecord[]> => {
  if (!isSupabaseConfigured || !supabase) {
    return demoTrips;
  }

  const { data, error } = await supabase
    .from("trips")
    .select("id, mode, distance_km, points_awarded, completed_at")
    .order("completed_at", { ascending: false })
    .limit(5);

  if (error || !data) {
    return handleError(demoTrips, error);
  }

  return data.map((trip) => ({
    id: trip.id,
    mode: trip.mode,
    distanceKm: Number(trip.distance_km ?? 0),
    points: Number(trip.points_awarded ?? 0),
    completedAt: trip.completed_at ?? new Date().toISOString(),
  }));
};

export const fetchActiveChallenges = async (): Promise<ChallengeRecord[]> => {
  if (!isSupabaseConfigured || !supabase) {
    return demoChallenges;
  }

  const { data: userData } = await supabase.auth.getUser();
  const userId = userData.user?.id;

  const { data, error } = await supabase
    .from("challenges")
    .select("id, title, description, target_value, reward_points")
    .order("start_at", { ascending: true })
    .limit(5);

  if (error || !data) {
    return handleError(demoChallenges, error);
  }

  let progress: Record<string, number> = {};

  if (userId) {
    const { data: progressRows } = await supabase
      .from("challenge_progress")
      .select("challenge_id, progress_value")
      .eq("user_id", userId);

    progress =
      progressRows?.reduce<Record<string, number>>((acc, row) => {
        acc[row.challenge_id] = Number(row.progress_value ?? 0);
        return acc;
      }, {}) ?? {};
  }

  return data.map((challenge) => ({
    id: challenge.id,
    title: challenge.title,
    description: challenge.description ?? "",
    progress: progress[challenge.id] ?? 0,
    target: Number(challenge.target_value ?? 0),
    reward: Number(challenge.reward_points ?? 0),
  }));
};

export const fetchRewards = async (): Promise<RewardRecord[]> => {
  if (!isSupabaseConfigured || !supabase) {
    return demoRewards;
  }

  const { data, error } = await supabase
    .from("rewards")
    .select("id, title, description, category, cost_points")
    .order("created_at", { ascending: false })
    .limit(12);

  if (error || !data) {
    return handleError(demoRewards, error);
  }

  return data.map((reward) => ({
    id: reward.id,
    title: reward.title,
    description: reward.description ?? "",
    category: reward.category,
    cost: Number(reward.cost_points ?? 0),
  }));
};

export const fetchInsights = async (): Promise<InsightsSummary> => {
  if (!isSupabaseConfigured || !supabase) {
    return demoAnalytics;
  }

  const [{ data: kpi }, { data: modeShare }, { data: weeklyTrend }] = await Promise.all([
    supabase.from("analytics_kpis").select("*").maybeSingle(),
    supabase.from("analytics_mode_share").select("mode, percentage"),
    supabase.from("analytics_weekly_ridership").select("week_label, total_points"),
  ]);

  if (!kpi) {
    return demoAnalytics;
  }

  return {
    totalTrips: Number(kpi.total_trips ?? 0),
    totalUsers: Number(kpi.active_users ?? 0),
    averagePoints: Number(kpi.rewards_redeemed ?? 0),
    weeklyTrend:
      weeklyTrend?.map((row) => ({
        label: row.week_label as string,
        value: Number(row.total_points ?? 0),
      })) ?? demoAnalytics.weeklyTrend,
    modeShare:
      modeShare?.map((row) => ({
        label: row.mode as string,
        percentage: Number(row.percentage ?? 0),
      })) ?? demoAnalytics.modeShare,
  };
};

