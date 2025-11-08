import React, { type ReactNode } from "react";
import { View } from "react-native";

import { useTheme } from "../providers/ThemeProvider";

type Props = {
  children: ReactNode;
  padding?: number;
};

export const SurfaceCard = ({ children, padding }: Props) => {
  const theme = useTheme();
  return (
    <View
      style={{
        backgroundColor: theme.colors.surface,
        borderRadius: theme.radii.lg,
        padding: padding ?? theme.spacing.lg,
        shadowColor: theme.colors.shadow,
        shadowOpacity: 0.12,
        shadowRadius: 20,
        shadowOffset: { width: 0, height: 12 },
        elevation: 5,
        marginBottom: theme.spacing.lg,
      }}
    >
      {children}
    </View>
  );
};

