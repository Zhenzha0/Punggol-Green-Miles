import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { useSupabase } from "../../providers/SupabaseProvider";
import { useTheme } from "../../providers/ThemeProvider";

const DEMO_EMAIL = "demo@greenmiles.app";
const DEMO_PASSWORD = "greenmiles-demo";

export const SignInScreen = () => {
  const { signIn, isLoading, isConfigured, activateDemoSession, isDemoSession } = useSupabase();
  const theme = useTheme();

  const [email, setEmail] = useState(DEMO_EMAIL);
  const [password, setPassword] = useState(DEMO_PASSWORD);

  const handleSignIn = async () => {
    try {
      await signIn({ email, password });
    } catch (error) {
      activateDemoSession();
      Alert.alert(
        "Offline demo mode",
        "We couldn't reach Supabase, so the app is running with demo data. Reconfigure the network and restart to enable real authentication.",
      );
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            paddingHorizontal: theme.spacing.xl,
            paddingTop: theme.spacing.xxl,
            paddingBottom: theme.spacing.xl,
          }}
        >
          <View style={{ marginBottom: theme.spacing.xl }}>
            <Text
              style={{
                ...theme.typography.display,
                color: theme.colors.primary,
                marginBottom: theme.spacing.sm,
              }}
            >
              Punggol Green Miles
            </Text>
            <Text
              style={{
                ...theme.typography.body,
                color: theme.colors.textSecondary,
              }}
            >
              Turn your sustainable journeys into tangible rewards. Use the demo credentials below
              or replace them with your own account later.
            </Text>
          </View>

          {(!isConfigured || isDemoSession) && (
            <View
              style={{
                backgroundColor: theme.colors.warning,
                borderRadius: theme.radii.lg,
                padding: theme.spacing.md,
                marginBottom: theme.spacing.lg,
              }}
            >
              <Text
                style={{
                  ...theme.typography.caption,
                  color: theme.colors.background,
                  fontWeight: "600",
                }}
              >
                {isConfigured
                  ? "Supabase is unreachable right now. You're viewing the offline demo experience."
                  : "Configure Supabase keys in `.env` to enable authentication. The app will run in demo mode until then."}
              </Text>
            </View>
          )}

          <View
            style={{
              backgroundColor: theme.colors.surface,
              borderRadius: theme.radii.lg,
              padding: theme.spacing.xl,
              shadowColor: theme.colors.shadow,
              shadowOpacity: 0.2,
              shadowRadius: 12,
              shadowOffset: { width: 0, height: 8 },
              elevation: 4,
            }}
          >
            <View style={{ marginBottom: theme.spacing.lg }}>
              <Text style={{ ...theme.typography.subtitle, color: theme.colors.textPrimary }}>
                Sign in
              </Text>
              <Text
                style={{
                  ...theme.typography.caption,
                  color: theme.colors.textSecondary,
                  marginTop: theme.spacing.sm,
                }}
              >
                Use the demo account or create a Supabase user and update credentials later.
              </Text>
            </View>

            <View style={{ gap: theme.spacing.lg }}>
              <View>
                <Text style={{ ...theme.typography.caption, color: theme.colors.textSecondary }}>
                  Email
                </Text>
                <TextInput
                  autoCapitalize="none"
                  autoComplete="email"
                  keyboardType="email-address"
                  style={{
                    backgroundColor: theme.colors.highlight,
                    borderRadius: theme.radii.md,
                    padding: theme.spacing.md,
                    marginTop: theme.spacing.sm,
                    color: theme.colors.textPrimary,
                  }}
                  value={email}
                  onChangeText={setEmail}
                />
              </View>
              <View>
                <Text style={{ ...theme.typography.caption, color: theme.colors.textSecondary }}>
                  Password
                </Text>
                <TextInput
                  secureTextEntry
                  autoCapitalize="none"
                  style={{
                    backgroundColor: theme.colors.highlight,
                    borderRadius: theme.radii.md,
                    padding: theme.spacing.md,
                    marginTop: theme.spacing.sm,
                    color: theme.colors.textPrimary,
                  }}
                  value={password}
                  onChangeText={setPassword}
                />
              </View>
            </View>

            <View style={{ gap: theme.spacing.md, marginTop: theme.spacing.xl }}>
              <TouchableOpacity
                onPress={handleSignIn}
                disabled={isLoading}
                style={{
                  backgroundColor: theme.colors.primary,
                  borderRadius: theme.radii.pill,
                  paddingVertical: theme.spacing.md,
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: theme.spacing.sm,
                  opacity: isLoading ? 0.6 : 1,
                }}
              >
                <Ionicons name="log-in" size={20} color={theme.colors.surface} />
                <Text
                  style={{
                    ...theme.typography.subtitle,
                    color: theme.colors.surface,
                  }}
                >
                  {isLoading ? "Signing in..." : "Continue with Supabase"}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  activateDemoSession();
                  Alert.alert(
                    "Demo mode enabled",
                    "You're now browsing the offline demo experience. Reconnect to Supabase and restart the app to sign in for real data.",
                  );
                }}
                style={{
                  backgroundColor: theme.colors.highlight,
                  borderRadius: theme.radii.pill,
                  paddingVertical: theme.spacing.md,
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: theme.spacing.sm,
                }}
              >
                <Ionicons name="flash" size={20} color={theme.colors.primary} />
                <Text
                  style={{
                    ...theme.typography.subtitle,
                    color: theme.colors.primary,
                  }}
                >
                  Quick preview (offline demo)
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

