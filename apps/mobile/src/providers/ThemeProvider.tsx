import React, { createContext, useContext, type ReactNode } from "react";

import { theme, type Theme } from "../theme";

type ThemeContextValue = Theme;

const ThemeContext = createContext<ThemeContextValue>(theme);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => useContext(ThemeContext);

