export const palette = {
  forest: "#1C5F3A",
  moss: "#2F7D4E",
  fern: "#4F9F5F",
  sage: "#8BC69A",
  mint: "#D2E8D8",
  cream: "#F4F1EA",
  sand: "#E5D8C5",
  charcoal: "#2C3138",
  graphite: "#4A515B",
  white: "#FFFFFF",
  warning: "#F29F05",
  success: "#2EBD85",
  info: "#1E7FBF",
};

export const themeColors = {
  background: palette.cream,
  surface: palette.white,
  primary: palette.forest,
  primaryMuted: palette.moss,
  accent: palette.fern,
  highlight: palette.sage,
  textPrimary: palette.charcoal,
  textSecondary: palette.graphite,
  border: "rgba(76, 125, 95, 0.2)",
  shadow: "rgba(28, 95, 58, 0.1)",
  warning: palette.warning,
  success: palette.success,
  info: palette.info,
};

export type ThemeColors = typeof themeColors;

