import { Ionicons } from "@expo/vector-icons";
import { format } from "date-fns";
import React, { useEffect, useMemo, useState } from "react";
import { SafeAreaView, ScrollView, Text, View } from "react-native";

import { SurfaceCard } from "../components/SurfaceCard";
import { useTheme } from "../providers/ThemeProvider";
import {
  fetchActiveChallenges,
  fetchRecentTrips,
  type ChallengeRecord,
  type TripRecord,
} from "../services/dataService";
import { demoChallenges, demoTrips } from "../services/demoData";

const modeIcon: Record<TripRecord["mode"], keyof typeof Ionicons.glyphMap> = {
  Walk: "walk",
  Cycle: "bicycle",
  Bus: "bus",
  MRT: "train",
  Scooter: "flash",
};

export const HomeScreen = () => {
  const theme = useTheme();
  const [trips, setTrips] = useState<TripRecord[]>(demoTrips);
  const [challenges, setChallenges] = useState<ChallengeRecord[]>(demoChallenges);

  useEffect(() => {
    void (async () => {
      const [recentTrips, activeChallenges] = await Promise.all([
        fetchRecentTrips(),
        fetchActiveChallenges(),
      ]);
      setTrips(recentTrips);
      setChallenges(activeChallenges);
    })();
  }, []);

  const totalPoints = useMemo(
    () => trips.reduce((acc, trip) => acc + trip.points, 0),
    [trips],
  );
  const totalDistance = useMemo(
    () => trips.reduce((acc, trip) => acc + trip.distanceKm, 0),
    [trips],
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={{
          paddingHorizontal: theme.spacing.xl,
          paddingBottom: theme.spacing.xxl,
          paddingTop: theme.spacing.md,
        }}
      >
        <Text style={{ ...theme.typography.caption, color: theme.colors.textSecondary }}>
          Today
        </Text>
        <Text
          style={{
            ...theme.typography.display,
            color: theme.colors.primary,
            marginBottom: theme.spacing.lg,
          }}
        >
          Hi, Kimly Commuter 👋
        </Text>

        <SurfaceCard padding={theme.spacing.xl}>
          <Text style={{ ...theme.typography.subtitle, color: theme.colors.textPrimary }}>
            Green Miles Balance
          </Text>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              marginTop: theme.spacing.lg,
            }}
          >
            <View>
              <Text
                style={{
                  ...theme.typography.display,
                  color: theme.colors.primary,
                }}
              >
                {totalPoints}
              </Text>
              <Text style={{ ...theme.typography.caption, color: theme.colors.textSecondary }}>
                +120 today
              </Text>
            </View>
            <View
              style={{
                backgroundColor: theme.colors.highlight,
                paddingHorizontal: theme.spacing.lg,
                paddingVertical: theme.spacing.sm,
                borderRadius: theme.radii.pill,
              }}
            >
              <Text
                style={{
                  ...theme.typography.caption,
                  color: theme.colors.primary,
                  fontWeight: "600",
                }}
              >
                Keep it up — 1 ride from weekly bonus!
              </Text>
            </View>
          </View>
        </SurfaceCard>

        <SurfaceCard>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: theme.spacing.md,
            }}
          >
            <Text style={{ ...theme.typography.subtitle, color: theme.colors.textPrimary }}>
              Recent journeys
            </Text>
            <Text style={{ ...theme.typography.caption, color: theme.colors.accent }}>
              View all
            </Text>
          </View>
          <View style={{ gap: theme.spacing.md }}>
            {trips.map((trip) => (
              <View
                key={trip.id}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <View style={{ flexDirection: "row", alignItems: "center", gap: theme.spacing.md }}>
                  <View
                    style={{
                      backgroundColor: theme.colors.highlight,
                      borderRadius: theme.radii.lg,
                      padding: theme.spacing.md,
                    }}
                  >
                    <Ionicons
                      name={modeIcon[trip.mode] ?? "walk"}
                      size={22}
                      color={theme.colors.primary}
                    />
                  </View>
                  <View>
                    <Text style={{ ...theme.typography.body, color: theme.colors.textPrimary }}>
                      {trip.mode} · {trip.distanceKm.toFixed(1)} km
                    </Text>
                    <Text style={{ ...theme.typography.caption, color: theme.colors.textSecondary }}>
                      {format(new Date(trip.completedAt), "MMM d, h:mma")}
                    </Text>
                  </View>
                </View>
                <Text style={{ ...theme.typography.subtitle, color: theme.colors.primary }}>
                  +{trip.points}
                </Text>
              </View>
            ))}
          </View>
        </SurfaceCard>

        <SurfaceCard>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: theme.spacing.md,
            }}
          >
            <Text style={{ ...theme.typography.subtitle, color: theme.colors.textPrimary }}>
              Active challenges
            </Text>
            <Text style={{ ...theme.typography.caption, color: theme.colors.accent }}>
              See details
            </Text>
          </View>
          <View style={{ gap: theme.spacing.lg }}>
            {challenges.map((challenge) => {
              const progressRatio = Math.min(challenge.progress / challenge.target, 1);

              return (
                <View key={challenge.id} style={{ gap: theme.spacing.sm }}>
                  <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                    <Text
                      style={{
                        ...theme.typography.body,
                        color: theme.colors.textPrimary,
                        fontWeight: "600",
                      }}
                    >
                      {challenge.title}
                    </Text>
                    <Text style={{ ...theme.typography.caption, color: theme.colors.accent }}>
                      +{challenge.reward} pts
                    </Text>
                  </View>
                  <Text style={{ ...theme.typography.caption, color: theme.colors.textSecondary }}>
                    {challenge.description}
                  </Text>
                  <View
                    style={{
                      height: 10,
                      backgroundColor: theme.colors.highlight,
                      borderRadius: theme.radii.pill,
                      overflow: "hidden",
                    }}
                  >
                    <View
                      style={{
                        height: "100%",
                        width: `${progressRatio * 100}%`,
                        backgroundColor: theme.colors.primary,
                      }}
                    />
                  </View>
                  <Text
                    style={{
                      ...theme.typography.caption,
                      color: theme.colors.textSecondary,
                      textAlign: "right",
                    }}
                  >
                    {challenge.progress.toFixed(1)} / {challenge.target} km
                  </Text>
                </View>
              );
            })}
          </View>
        </SurfaceCard>

        <SurfaceCard>
          <Text style={{ ...theme.typography.subtitle, color: theme.colors.textPrimary }}>
            Impact snapshot
          </Text>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginTop: theme.spacing.lg,
            }}
          >
            <View>
              <Text style={{ ...theme.typography.caption, color: theme.colors.textSecondary }}>
                Total distance
              </Text>
              <Text
                style={{
                  ...theme.typography.subtitle,
                  color: theme.colors.primary,
                  marginTop: theme.spacing.xs,
                }}
              >
                {totalDistance.toFixed(1)} km
              </Text>
            </View>
            <View>
              <Text style={{ ...theme.typography.caption, color: theme.colors.textSecondary }}>
                CO₂ saved
              </Text>
              <Text
                style={{
                  ...theme.typography.subtitle,
                  color: theme.colors.primary,
                  marginTop: theme.spacing.xs,
                }}
              >
                4.2 kg
              </Text>
            </View>
            <View>
              <Text style={{ ...theme.typography.caption, color: theme.colors.textSecondary }}>
                Avg. pace
              </Text>
              <Text
                style={{
                  ...theme.typography.subtitle,
                  color: theme.colors.primary,
                  marginTop: theme.spacing.xs,
                }}
              >
                5.6 km/h
              </Text>
            </View>
          </View>
        </SurfaceCard>
      </ScrollView>
    </SafeAreaView>
  );
};

