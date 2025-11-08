import { themeColors } from "./colors";

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const radii = {
  xs: 6,
  sm: 10,
  md: 16,
  lg: 24,
  xl: 32,
  pill: 999,
};

export const typography = {
  display: {
    fontFamily: "System",
    fontSize: 34,
    fontWeight: "700" as const,
    lineHeight: 42,
  },
  title: {
    fontFamily: "System",
    fontSize: 24,
    fontWeight: "700" as const,
    lineHeight: 30,
  },
  subtitle: {
    fontFamily: "System",
    fontSize: 18,
    fontWeight: "600" as const,
    lineHeight: 24,
  },
  body: {
    fontFamily: "System",
    fontSize: 16,
    fontWeight: "400" as const,
    lineHeight: 22,
  },
  caption: {
    fontFamily: "System",
    fontSize: 14,
    fontWeight: "400" as const,
    lineHeight: 18,
  },
};

export const theme = {
  colors: themeColors,
  spacing,
  radii,
  typography,
};

export type Theme = typeof theme;

