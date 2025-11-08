import { DefaultTheme, NavigationContainer } from "@react-navigation/native";
import React, { type ReactNode } from "react";

import { SupabaseProvider } from "./SupabaseProvider";
import { ThemeProvider } from "./ThemeProvider";
import { theme } from "../theme";

type Props = {
  children: ReactNode;
};

export const AppProviders = ({ children }: Props) => {
  const navigationTheme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      background: theme.colors.background,
      card: theme.colors.surface,
      primary: theme.colors.primary,
      text: theme.colors.textPrimary,
      border: theme.colors.border,
    },
  };

  return (
    <SupabaseProvider>
      <ThemeProvider>
        <NavigationContainer theme={navigationTheme}>{children}</NavigationContainer>
      </ThemeProvider>
    </SupabaseProvider>
  );
};

