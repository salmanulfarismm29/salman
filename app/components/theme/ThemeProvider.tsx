"use client";

import { createContext, useEffect, useState, type ReactNode } from "react";
import type { Theme, ThemeContextType } from "../../types";

/**
 * Theme Context
 * 
 * Provides theme state and toggle functionality throughout the application.
 * Using createContext with proper typing ensures type safety for consumers.
 */
export const ThemeContext = createContext<ThemeContextType | null>(null);

/**
 * ThemeProvider Props
 */
interface ThemeProviderProps {
  children: ReactNode;
}

/**
 * ThemeProvider Component
 * 
 * Manages theme state (dark/light) with localStorage persistence.
 * Automatically applies theme to document element for CSS theming.
 * 
 * @param children - Child components that will have access to theme context
 */
export default function ThemeProvider({ children }: ThemeProviderProps): JSX.Element {
  const [theme, setTheme] = useState<Theme>("dark");
  const [mounted, setMounted] = useState(false);

  // Sync with the blocking script's result on mount
  useEffect(() => {
    setMounted(true);
    const scriptTheme = document.documentElement.getAttribute("data-theme") as Theme;
    if (scriptTheme) {
      setTheme(scriptTheme);
    }
  }, []);

  // Persist changes only after mount and initial sync
  useEffect(() => {
    if (mounted) {
      document.documentElement.setAttribute("data-theme", theme);
      localStorage.setItem("theme", theme);
    }
  }, [theme, mounted]);

  const toggleTheme = (): void => {
    setTheme((previousTheme) => (previousTheme === "dark" ? "light" : "dark"));
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
