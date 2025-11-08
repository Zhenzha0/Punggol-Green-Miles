import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React, { useMemo } from "react";
import { ActivityIndicator, Platform, View } from "react-native";

import { useSupabase } from "../providers/SupabaseProvider";
import { useTheme } from "../providers/ThemeProvider";
import { FeedbackScreen } from "../screens/FeedbackScreen";
import { HomeScreen } from "../screens/HomeScreen";
import { InsightsScreen } from "../screens/InsightsScreen";
import { RewardsScreen } from "../screens/RewardsScreen";
import { TrackScreen } from "../screens/TrackScreen";
import { SignInScreen } from "../screens/auth/SignInScreen";

export type RootStackParamList = {
  Auth: undefined;
  App: undefined;
};

export type TabsParamList = {
  Home: undefined;
  Track: undefined;
  Rewards: undefined;
  Feedback: undefined;
  Insights: undefined;
};

const Tab = createBottomTabNavigator<TabsParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();

const BottomTabs = () => {
  const theme = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textSecondary,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.border,
          height: Platform.OS === "ios" ? 88 : 64,
          paddingBottom: Platform.OS === "ios" ? 24 : 12,
        },
        tabBarIcon: ({ color, size }) => {
          const iconName: Record<keyof TabsParamList, keyof typeof Ionicons.glyphMap> = {
            Home: "leaf",
            Track: "walk",
            Rewards: "gift",
            Feedback: "chatbubble-ellipses",
            Insights: "analytics",
          };
          return <Ionicons name={iconName[route.name]} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Track" component={TrackScreen} />
      <Tab.Screen name="Rewards" component={RewardsScreen} />
      <Tab.Screen name="Feedback" component={FeedbackScreen} />
      <Tab.Screen name="Insights" component={InsightsScreen} />
    </Tab.Navigator>
  );
};

export const RootNavigator = () => {
  const { session, isLoading, isDemoSession } = useSupabase();
  const theme = useTheme();

  const hasAccess = Boolean(session || isDemoSession);
  const initialRouteName = useMemo<keyof RootStackParamList>(
    () => (hasAccess ? "App" : "Auth"),
    [hasAccess],
  );

  if (isLoading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: theme.colors.background,
        }}
      >
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  return (
    <Stack.Navigator initialRouteName={initialRouteName} screenOptions={{ headerShown: false }}>
      {hasAccess ? (
        <Stack.Screen name="App" component={BottomTabs} />
      ) : (
        <Stack.Screen name="Auth" component={SignInScreen} />
      )}
    </Stack.Navigator>
  );
};

