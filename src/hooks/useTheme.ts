/**
 * useTheme hook — thin wrapper around next-themes for type safety.
 */

"use client";

import { useTheme as useNextTheme } from "next-themes";

export function useTheme() {
  const { theme, setTheme, resolvedTheme, systemTheme } = useNextTheme();

  return {
    theme: resolvedTheme ?? theme ?? "light",
    setTheme,
    isDark: (resolvedTheme ?? theme) === "dark",
    isLight: (resolvedTheme ?? theme) === "light",
    toggle: () => setTheme((resolvedTheme ?? theme) === "dark" ? "light" : "dark"),
    systemTheme,
  };
}
