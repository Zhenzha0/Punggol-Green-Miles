import { format } from "date-fns";
import React, { useEffect, useMemo, useState } from "react";
import { SafeAreaView, ScrollView, Text, View } from "react-native";

import { SurfaceCard } from "../components/SurfaceCard";
import { useTheme } from "../providers/ThemeProvider";
import { fetchInsights, type InsightsSummary } from "../services/dataService";
import { demoAnalytics } from "../services/demoData";

export const InsightsScreen = () => {
  const theme = useTheme();
  const [insights, setInsights] = useState<InsightsSummary>(demoAnalytics);

  useEffect(() => {
    void (async () => {
      const data = await fetchInsights();
      setInsights(data);
    })();
  }, []);

  const totalTrips = useMemo(() => insights.totalTrips ?? 0, [insights]);
  const totalUsers = useMemo(() => insights.totalUsers ?? 0, [insights]);
  const averagePoints = useMemo(() => insights.averagePoints ?? 0, [insights]);
  const maxWeeklyValue = useMemo(
    () => Math.max(...insights.weeklyTrend.map((point) => point.value), 1),
    [insights.weeklyTrend],
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={{
          paddingHorizontal: theme.spacing.xl,
          paddingBottom: theme.spacing.xxl,
          paddingTop: theme.spacing.md,
          gap: theme.spacing.lg,
        }}
      >
        <SurfaceCard>
          <Text style={{ ...theme.typography.subtitle, color: theme.colors.textPrimary }}>
            Punggol Coast mobility insights
          </Text>
          <Text
            style={{
              ...theme.typography.caption,
              color: theme.colors.textSecondary,
              marginTop: theme.spacing.xs,
            }}
          >
            Updated {format(new Date(), "MMM d, yyyy · h:mma")}
          </Text>
        </SurfaceCard>

        <View style={{ flexDirection: "row", gap: theme.spacing.lg }}>
          <SurfaceCard>
            <Text style={{ ...theme.typography.caption, color: theme.colors.textSecondary }}>
              Total tracked trips
            </Text>
            <Text
              style={{
                ...theme.typography.subtitle,
                color: theme.colors.primary,
                marginTop: theme.spacing.xs,
              }}
            >
              {totalTrips.toLocaleString()}
            </Text>
          </SurfaceCard>
          <SurfaceCard>
            <Text style={{ ...theme.typography.caption, color: theme.colors.textSecondary }}>
              Active commuters
            </Text>
            <Text
              style={{
                ...theme.typography.subtitle,
                color: theme.colors.primary,
                marginTop: theme.spacing.xs,
              }}
            >
              {totalUsers.toLocaleString()}
            </Text>
          </SurfaceCard>
        </View>

        <SurfaceCard>
          <Text style={{ ...theme.typography.subtitle, color: theme.colors.textPrimary }}>
            Weekly ridership (Green Miles)
          </Text>
          <View style={{ flexDirection: "row", gap: theme.spacing.sm, marginTop: theme.spacing.lg }}>
            {insights.weeklyTrend.map((point) => (
              <View
                key={point.label}
                style={{ flex: 1, alignItems: "center", gap: theme.spacing.sm }}
              >
                <View
                  style={{
                    height: 120,
                    width: 26,
                    borderRadius: theme.radii.md,
                    backgroundColor: theme.colors.highlight,
                    justifyContent: "flex-end",
                  }}
                >
                  <View
                    style={{
                      height: Math.min((point.value / maxWeeklyValue) * 120, 120),
                      backgroundColor: theme.colors.primary,
                      borderRadius: theme.radii.md,
                    }}
                  />
                </View>
                <Text style={{ ...theme.typography.caption, color: theme.colors.textSecondary }}>
                  {point.label}
                </Text>
              </View>
            ))}
          </View>
        </SurfaceCard>

        <SurfaceCard>
          <Text style={{ ...theme.typography.subtitle, color: theme.colors.textPrimary }}>
            Mode share
          </Text>
          <View style={{ gap: theme.spacing.md, marginTop: theme.spacing.lg }}>
            {insights.modeShare.map((item) => (
              <View key={item.label}>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    marginBottom: theme.spacing.xs,
                  }}
                >
                  <Text style={{ ...theme.typography.caption, color: theme.colors.textPrimary }}>
                    {item.label}
                  </Text>
                  <Text style={{ ...theme.typography.caption, color: theme.colors.primary }}>
                    {item.percentage}%
                  </Text>
                </View>
                <View
                  style={{
                    height: 10,
                    backgroundColor: theme.colors.highlight,
                    borderRadius: theme.radii.pill,
                  }}
                >
                  <View
                    style={{
                      height: "100%",
                      width: `${Math.min(item.percentage, 100)}%`,
                      backgroundColor: theme.colors.primary,
                      borderRadius: theme.radii.pill,
                    }}
                  />
                </View>
              </View>
            ))}
          </View>
        </SurfaceCard>

        <SurfaceCard>
          <Text style={{ ...theme.typography.subtitle, color: theme.colors.textPrimary }}>
            Average points redeemed per user
          </Text>
          <Text
            style={{
              ...theme.typography.display,
              color: theme.colors.primary,
              marginTop: theme.spacing.md,
            }}
          >
            {averagePoints.toLocaleString()} GM
          </Text>
          <Text
            style={{
              ...theme.typography.caption,
              color: theme.colors.textSecondary,
              marginTop: theme.spacing.sm,
            }}
          >
            Government agencies can drill deeper via the dedicated web dashboard for full route
            analytics and feedback clustering.
          </Text>
        </SurfaceCard>
      </ScrollView>
    </SafeAreaView>
  );
};

