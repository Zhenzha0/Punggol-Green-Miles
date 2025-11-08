import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Alert,
  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { SurfaceCard } from "../components/SurfaceCard";
import { useTheme } from "../providers/ThemeProvider";

const CATEGORIES = [
  { id: "user-experience", label: "User Experience" },
  { id: "technical", label: "Technical Issue" },
  { id: "transport", label: "Transport Service" },
];

export const FeedbackScreen = () => {
  const theme = useTheme();
  const [category, setCategory] = useState(CATEGORIES[0].id);
  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    if (!message.trim()) {
      Alert.alert("Feedback", "Please enter a message before submitting.");
      return;
    }
    Alert.alert(
      "Thank you!",
      "Your feedback has been captured for the Punggol Coast transport insights team.",
    );
    setMessage("");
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
              color: theme.colors.textPrimary,
              marginBottom: theme.spacing.sm,
            }}
          >
            Share feedback
          </Text>
          <Text style={{ ...theme.typography.caption, color: theme.colors.textSecondary }}>
            Help us improve the commuting experience around Punggol Coast.
          </Text>
        </SurfaceCard>

        <SurfaceCard>
          <Text style={{ ...theme.typography.caption, color: theme.colors.textSecondary }}>
            Category
          </Text>
          <View
            style={{
              flexDirection: "row",
              marginTop: theme.spacing.md,
              gap: theme.spacing.sm,
            }}
          >
            {CATEGORIES.map((option) => {
              const isSelected = option.id === category;
              return (
                <TouchableOpacity
                  key={option.id}
                  onPress={() => setCategory(option.id)}
                  style={{
                    flex: 1,
                    backgroundColor: isSelected ? theme.colors.primary : theme.colors.highlight,
                    paddingVertical: theme.spacing.sm,
                    paddingHorizontal: theme.spacing.sm,
                    borderRadius: theme.radii.pill,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Text
                    numberOfLines={2}
                    style={{
                      ...theme.typography.caption,
                      color: isSelected ? theme.colors.surface : theme.colors.textPrimary,
                      fontWeight: "600",
                      textAlign: "center",
                    }}
                  >
                    {option.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={{ ...theme.typography.caption, color: theme.colors.textSecondary, marginTop: theme.spacing.lg }}>
            Message
          </Text>
          <TextInput
            multiline
            numberOfLines={6}
            style={{
              backgroundColor: theme.colors.highlight,
              borderRadius: theme.radii.lg,
              padding: theme.spacing.md,
              marginTop: theme.spacing.sm,
              color: theme.colors.textPrimary,
              minHeight: 140,
              textAlignVertical: "top",
            }}
            placeholder="Describe your experience, issue, or suggestion..."
            placeholderTextColor={theme.colors.textSecondary}
            value={message}
            onChangeText={setMessage}
            maxLength={500}
          />

          <TouchableOpacity
            style={{
              marginTop: theme.spacing.lg,
              backgroundColor: theme.colors.primary,
              borderRadius: theme.radii.pill,
              paddingVertical: theme.spacing.md,
              paddingHorizontal: theme.spacing.md,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: theme.spacing.sm,
            }}
            onPress={handleSubmit}
          >
            <Ionicons name="send" size={18} color={theme.colors.surface} />
            <Text
              style={{ ...theme.typography.subtitle, color: theme.colors.surface }}
              numberOfLines={1}
            >
              Submit feedback
            </Text>
          </TouchableOpacity>
        </SurfaceCard>
      </ScrollView>
    </SafeAreaView>
  );
};

