import type { ConfigContext, ExpoConfig } from "expo/config";

const APP_NAME = "PGMP Green Miles";
const APP_SLUG = "pgmp-green-miles";

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: APP_NAME,
  slug: APP_SLUG,
  version: "1.0.0",
  orientation: "portrait",
  icon: "./assets/icon.png",
  userInterfaceStyle: "light",
  splash: {
    image: "./assets/splash-icon.png",
    resizeMode: "contain",
    backgroundColor: "#F4F1EA",
  },
  ios: {
    supportsTablet: true,
    bundleIdentifier: "com.pgmp.greenmiles",
  },
  android: {
    adaptiveIcon: {
      foregroundImage: "./assets/adaptive-icon.png",
      backgroundColor: "#F4F1EA",
    },
    package: "com.pgmp.greenmiles",
    permissions: [
      "ACCESS_COARSE_LOCATION",
      "ACCESS_FINE_LOCATION",
      "FOREGROUND_SERVICE",
      "ACTIVITY_RECOGNITION",
    ],
    playStoreUrl: "",
  },
  extra: {
    ...config.extra,
    api: {
      supabaseUrl: process.env.EXPO_PUBLIC_SUPABASE_URL,
      supabaseAnonKey: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY,
      mapboxToken: process.env.EXPO_PUBLIC_MAPBOX_TOKEN,
      ltaApiKey: process.env.EXPO_PUBLIC_LTA_API_KEY,
      supabaseStorageBucket:
        process.env.EXPO_PUBLIC_SUPABASE_STORAGE_BUCKET ?? "feedback-images",
    },
    appEnvironment: process.env.APP_ENV ?? "development",
    eas: {
      projectId: "00000000-0000-0000-0000-000000000000",
    },
  },
  plugins: ["expo-location"],
  experiments: {
    tsconfigPaths: true,
  },
});

