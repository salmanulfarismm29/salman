"use client";

import { useContext } from "react";
import { ThemeContext } from "./ThemeProvider";
import type { ThemeContextType, Theme } from "../../types";

/**
 * Extended theme hook return type
 */
interface UseThemeReturn extends ThemeContextType {
  /** Alias for theme property (for backward compatibility) */
  themeName: Theme;
}

/**
 * useTheme Hook
 * 
 * Provides access to the theme context. Must be used within a ThemeProvider.
 * Throws an error if used outside of ThemeProvider to fail fast and prevent bugs.
 * 
 * @returns Theme context with current theme and toggle function
 * @throws Error if used outside ThemeProvider
 * 
 * @example
 * function MyComponent() {
 *   const { theme, toggleTheme } = useTheme();
 *   return <button onClick={toggleTheme}>Current: {theme}</button>;
 * }
 */
export default function useTheme(): UseThemeReturn {
  const context = useContext(ThemeContext);
  
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }

  return {
    theme: context.theme,
    themeName: context.theme, // Alias for backward compatibility
    toggleTheme: context.toggleTheme,
  };
}
