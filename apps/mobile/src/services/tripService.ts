import { isSupabaseConfigured, supabase } from "../lib/supabaseClient";
import type { TripMode } from "../hooks/useTripTracker";

const MODE_MULTIPLIER: Record<TripMode, number> = {
  Walk: 10,
  Cycle: 12,
  Bus: 6,
  MRT: 8,
  Scooter: 9,
};

type CompleteTripPayload = {
  mode: TripMode;
  distanceKm: number;
  durationSeconds: number;
};

export const calculatePoints = ({ mode, distanceKm }: CompleteTripPayload) => {
  const multiplier = MODE_MULTIPLIER[mode] ?? 8;
  return Math.round(distanceKm * multiplier);
};

export const completeTrip = async (payload: CompleteTripPayload) => {
  const points = calculatePoints(payload);

  if (!isSupabaseConfigured || !supabase) {
    return { points };
  }

  const { data: userData } = await supabase.auth.getUser();
  const userId = userData.user?.id;

  if (!userId) {
    console.warn("[TripService] No authenticated user, skipping trip persist.");
    return { points };
  }

  const { error } = await supabase.from("trips").insert({
    mode: payload.mode,
    distance_km: payload.distanceKm,
    duration_seconds: payload.durationSeconds,
    points_awarded: points,
    user_id: userId,
  });

  if (error) {
    console.warn("[TripService] Unable to save trip", error);
  }

  return { points };
};

