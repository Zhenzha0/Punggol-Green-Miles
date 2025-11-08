import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import Constants from "expo-constants";

type ExtraConfig = {
  api?: {
    supabaseUrl?: string;
    supabaseAnonKey?: string;
  };
};

const extra = Constants.expoConfig?.extra as ExtraConfig | undefined;

const supabaseUrl = extra?.api?.supabaseUrl ?? "";
const supabaseAnonKey = extra?.api?.supabaseAnonKey ?? "";

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

let supabaseClient: SupabaseClient | null = null;

if (isSupabaseConfigured) {
  supabaseClient = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      autoRefreshToken: true,
      persistSession: true,
      storage: AsyncStorage,
    },
  });
} else {
  console.warn(
    "[Supabase] Missing EXPO_PUBLIC_SUPABASE_URL or EXPO_PUBLIC_SUPABASE_ANON_KEY. " +
      "Authentication will be disabled until those values are provided.",
  );
}

export const supabase = supabaseClient;

