import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import { Alert, SafeAreaView, ScrollView, Text, TouchableOpacity, View } from "react-native";

import { SurfaceCard } from "../components/SurfaceCard";
import { useTheme } from "../providers/ThemeProvider";
import { fetchRewards, type RewardRecord } from "../services/dataService";
import { demoRewards } from "../services/demoData";

export const RewardsScreen = () => {
  const theme = useTheme();
  const [balance] = useState(5420);
  const [rewards, setRewards] = useState<RewardRecord[]>(demoRewards);

  useEffect(() => {
    void (async () => {
      const fetched = await fetchRewards();
      setRewards(fetched);
    })();
  }, []);

  const handleRedeem = (title: string) => {
    Alert.alert("Redemption preview", `This would redeem: ${title}`);
  };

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
          <Text
            style={{
              ...theme.typography.subtitle,
              color: theme.colors.textSecondary,
              textTransform: "uppercase",
            }}
          >
            Rewards Wallet
          </Text>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              marginTop: theme.spacing.sm,
            }}
          >
            <Text
              style={{
                ...theme.typography.display,
                color: theme.colors.primary,
              }}
            >
              {balance.toLocaleString()} GM
            </Text>
            <View
              style={{
                backgroundColor: theme.colors.highlight,
                borderRadius: theme.radii.pill,
                paddingVertical: theme.spacing.xs,
                paddingHorizontal: theme.spacing.lg,
              }}
            >
              <Text style={{ ...theme.typography.caption, color: theme.colors.primary }}>
                GM = Green Miles points
              </Text>
            </View>
          </View>
        </SurfaceCard>

        <View>
          <Text
            style={{
              ...theme.typography.subtitle,
              color: theme.colors.textPrimary,
              marginBottom: theme.spacing.sm,
            }}
          >
            Curated for you
          </Text>
          <Text style={{ ...theme.typography.caption, color: theme.colors.textSecondary }}>
            Redeem exclusive perks from Punggol Coast partners.
          </Text>
        </View>

        {rewards.map((reward) => (
          <SurfaceCard key={reward.id}>
            <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
              <View style={{ flex: 1, paddingRight: theme.spacing.md }}>
                <Text style={{ ...theme.typography.subtitle, color: theme.colors.textPrimary }}>
                  {reward.title}
                </Text>
                <Text
                  style={{
                    ...theme.typography.caption,
                    color: theme.colors.textSecondary,
                    marginTop: theme.spacing.sm,
                  }}
                >
                  {reward.description}
                </Text>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: theme.spacing.sm,
                    marginTop: theme.spacing.md,
                  }}
                >
                  {reward.category ? (
                    <View
                      style={{
                        backgroundColor: theme.colors.highlight,
                        paddingHorizontal: theme.spacing.md,
                        paddingVertical: theme.spacing.xs,
                        borderRadius: theme.radii.pill,
                      }}
                    >
                      <Text
                        style={{
                          ...theme.typography.caption,
                          color: theme.colors.primary,
                        }}
                      >
                        {reward.category}
                      </Text>
                    </View>
                  ) : null}
                  <Text
                    style={{
                      ...theme.typography.body,
                      color: theme.colors.primary,
                      fontWeight: "600",
                    }}
                  >
                    {reward.cost} GM
                  </Text>
                </View>
              </View>

              <TouchableOpacity
                onPress={() => handleRedeem(reward.title)}
                style={{
                  alignSelf: "center",
                  backgroundColor: theme.colors.primary,
                  borderRadius: theme.radii.pill,
                  paddingVertical: theme.spacing.sm,
                  paddingHorizontal: theme.spacing.lg,
                  flexDirection: "row",
                  alignItems: "center",
                  gap: theme.spacing.xs,
                  flexShrink: 0,
                }}
              >
                <Ionicons name="gift" size={18} color={theme.colors.surface} />
                <Text
                  style={{
                    ...theme.typography.caption,
                    color: theme.colors.surface,
                    fontWeight: "600",
                    textAlign: "center",
                  }}
                  numberOfLines={1}
                >
                  Redeem
                </Text>
              </TouchableOpacity>
            </View>
          </SurfaceCard>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

