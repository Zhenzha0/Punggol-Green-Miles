import { Ionicons } from "@expo/vector-icons";
import MapView, { Polyline, PROVIDER_GOOGLE, type Region } from "react-native-maps";
import React, { useMemo, useRef, useState } from "react";
import {
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
  Dimensions,
  LayoutAnimation,
  UIManager,
  Platform,
  Alert,
} from "react-native";

import { SurfaceCard } from "../components/SurfaceCard";
import { useTripTracker, type TripMode } from "../hooks/useTripTracker";
import { useTheme } from "../providers/ThemeProvider";
import { completeTrip } from "../services/tripService";

if (
  Platform.OS === "android" &&
  UIManager.setLayoutAnimationEnabledExperimental &&
  typeof UIManager.setLayoutAnimationEnabledExperimental === "function"
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const { width } = Dimensions.get("window");
const INITIAL_REGION: Region = {
  latitude: 1.405,
  longitude: 103.902,
  latitudeDelta: 0.022,
  longitudeDelta: 0.022 * (width / 600),
};

const modeOptions: ReadonlyArray<{
  id: TripMode;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
}> = [
  { id: "Walk", label: "Walk", icon: "walk" },
  { id: "Cycle", label: "Ride", icon: "bicycle" },
  { id: "Bus", label: "Bus", icon: "bus" },
  { id: "MRT", label: "MRT", icon: "train" },
  { id: "Scooter", label: "Scooter", icon: "flash" },
] as const;

export const TrackScreen = () => {
  const theme = useTheme();
  const mapRef = useRef<MapView>(null);
  const { state, start, pause, resume, complete, reset, formattedDuration } = useTripTracker();
  const [selectedMode, setSelectedMode] = useState<(typeof modeOptions)[number]["id"]>("Walk");
  const [lastPointsEarned, setLastPointsEarned] = useState<number | null>(null);

  const canStart = state.status === "idle" || state.status === "completed";

  const primaryAction =
    state.status === "idle" || state.status === "completed"
      ? {
          label: "Start",
          icon: "play" as keyof typeof Ionicons.glyphMap,
          onPress: async () => {
            LayoutAnimation.easeInEaseOut();
            setLastPointsEarned(null);
            await start(selectedMode);
          },
        }
      : state.status === "active"
        ? {
            label: "Pause",
            icon: "pause" as keyof typeof Ionicons.glyphMap,
            onPress: () => {
              LayoutAnimation.easeInEaseOut();
              pause();
            },
          }
        : {
            label: "Resume",
            icon: "play" as keyof typeof Ionicons.glyphMap,
            onPress: async () => {
              LayoutAnimation.easeInEaseOut();
              await resume();
            },
          };

  const secondaryAction =
    state.status === "active" || state.status === "paused"
      ? {
          label: "Finish",
          icon: "flag" as keyof typeof Ionicons.glyphMap,
          onPress: () => {
            LayoutAnimation.easeInEaseOut();
            complete();
            void (async () => {
              const result = await completeTrip({
                mode: state.mode,
                distanceKm: state.distanceKm,
                durationSeconds: state.durationSeconds,
              });
              setLastPointsEarned(result.points);
              Alert.alert("Trip saved", `Great job! You earned ${result.points} Green Miles.`);
            })();
          },
        }
      : state.status === "completed"
        ? {
            label: "Reset",
            icon: "refresh" as keyof typeof Ionicons.glyphMap,
            onPress: () => {
              LayoutAnimation.easeInEaseOut();
              setLastPointsEarned(null);
              reset();
            },
          }
        : undefined;

  const pathCoords = state.path.map((coord) => ({
    latitude: coord.latitude,
    longitude: coord.longitude,
  }));

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <View style={{ flex: 1 }}>
        <MapView
          ref={mapRef}
          style={{ flex: 1 }}
          provider={PROVIDER_GOOGLE}
          initialRegion={INITIAL_REGION}
          showsUserLocation
          showsMyLocationButton
          customMapStyle={[
            {
              elementType: "geometry",
              stylers: [{ color: "#E6EFE6" }],
            },
            {
              featureType: "water",
              stylers: [{ color: "#A2D5C6" }],
            },
            {
              featureType: "poi.park",
              stylers: [{ color: "#BDE3C0" }],
            },
          ]}
        >
          {pathCoords.length > 1 && (
            <Polyline
              coordinates={pathCoords}
              strokeColor={theme.colors.primary}
              strokeWidth={6}
            />
          )}
        </MapView>

        <View
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            paddingHorizontal: theme.spacing.xl,
            paddingBottom: theme.spacing.xxl,
          }}
        >
          <SurfaceCard padding={theme.spacing.lg}>
            <Text style={{ ...theme.typography.subtitle, color: theme.colors.textPrimary }}>
              Track your journey
            </Text>
            <Text
              style={{
                ...theme.typography.caption,
                color: theme.colors.textSecondary,
                marginTop: theme.spacing.xs,
              }}
            >
              Make sure you stay within the Punggol Green Mile zone to earn rewards.
            </Text>

            <View
              style={{
                flexDirection: "row",
                marginTop: theme.spacing.lg,
                gap: theme.spacing.sm,
                justifyContent: "space-between",
              }}
            >
              {modeOptions.map((mode) => {
                const isActive = selectedMode === mode.id;
                return (
                  <TouchableOpacity
                    key={mode.id}
                    disabled={!canStart && mode.id !== state.mode}
                    onPress={() => setSelectedMode(mode.id)}
                    style={{
                      flex: 1,
                      paddingVertical: theme.spacing.sm,
                      borderRadius: theme.radii.md,
                      backgroundColor: isActive
                        ? theme.colors.primary
                        : theme.colors.highlight,
                      alignItems: "center",
                      opacity: !canStart && mode.id !== state.mode ? 0.5 : 1,
                    }}
                  >
                    <Ionicons
                      name={mode.icon}
                      size={18}
                      color={isActive ? theme.colors.surface : theme.colors.primary}
                    />
                    <Text
                      style={{
                        ...theme.typography.caption,
                        color: isActive ? theme.colors.surface : theme.colors.textPrimary,
                        marginTop: theme.spacing.xs,
                      }}
                    >
                      {mode.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                marginTop: theme.spacing.lg,
              }}
            >
              <View>
                <Text style={{ ...theme.typography.caption, color: theme.colors.textSecondary }}>
                  Duration
                </Text>
                <Text
                  style={{
                    ...theme.typography.subtitle,
                    color: theme.colors.primary,
                    marginTop: theme.spacing.xs,
                  }}
                >
                  {formattedDuration}
                </Text>
              </View>
              <View>
                <Text style={{ ...theme.typography.caption, color: theme.colors.textSecondary }}>
                  Distance
                </Text>
                <Text
                  style={{
                    ...theme.typography.subtitle,
                    color: theme.colors.primary,
                    marginTop: theme.spacing.xs,
                  }}
                >
                  {state.distanceKm.toFixed(2)} km
                </Text>
              </View>
              <View>
                <Text style={{ ...theme.typography.caption, color: theme.colors.textSecondary }}>
                  Mode
                </Text>
                <Text
                  style={{
                    ...theme.typography.subtitle,
                    color: theme.colors.primary,
                    marginTop: theme.spacing.xs,
                  }}
                >
                  {state.mode}
                </Text>
              </View>
            </View>

            <View
              style={{
                flexDirection: "row",
                marginTop: theme.spacing.lg,
                gap: theme.spacing.md,
              }}
            >
              <TouchableOpacity
                style={{
                  flex: 1,
                  backgroundColor: theme.colors.primary,
                  borderRadius: theme.radii.pill,
                  paddingVertical: theme.spacing.md,
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: theme.spacing.sm,
                }}
                onPress={() => void primaryAction.onPress()}
              >
                <Ionicons name={primaryAction.icon} size={18} color={theme.colors.surface} />
                <Text
                  style={{
                    ...theme.typography.subtitle,
                    color: theme.colors.surface,
                  }}
                >
                  {primaryAction.label}
                </Text>
              </TouchableOpacity>

              {secondaryAction ? (
                <TouchableOpacity
                  style={{
                    flex: 1,
                    backgroundColor: theme.colors.highlight,
                    borderRadius: theme.radii.pill,
                    paddingVertical: theme.spacing.md,
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: theme.spacing.sm,
                  }}
                  onPress={() => void secondaryAction.onPress()}
                >
                  <Ionicons
                    name={secondaryAction.icon}
                    size={18}
                    color={theme.colors.primary}
                  />
                  <Text
                    style={{
                      ...theme.typography.subtitle,
                      color: theme.colors.primary,
                    }}
                  >
                    {secondaryAction.label}
                  </Text>
                </TouchableOpacity>
              ) : null}
            </View>

            {lastPointsEarned !== null && (
              <View
                style={{
                  marginTop: theme.spacing.lg,
                  backgroundColor: theme.colors.highlight,
                  borderRadius: theme.radii.lg,
                  padding: theme.spacing.md,
                }}
              >
                <Text
                  style={{
                    ...theme.typography.body,
                    color: theme.colors.primary,
                    fontWeight: "600",
                  }}
                >
                  Trip saved! +{lastPointsEarned} GM added to your balance.
                </Text>
              </View>
            )}

            {state.error ? (
              <View
                style={{
                  marginTop: theme.spacing.md,
                  backgroundColor: theme.colors.warning,
                  borderRadius: theme.radii.lg,
                  padding: theme.spacing.md,
                }}
              >
                <Text
                  style={{
                    ...theme.typography.caption,
                    color: theme.colors.background,
                    fontWeight: "600",
                  }}
                >
                  {state.error}
                </Text>
              </View>
            ) : null}
          </SurfaceCard>
        </View>
      </View>
    </SafeAreaView>
  );
};

