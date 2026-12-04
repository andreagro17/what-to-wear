import { createContext, useContext, useState, type ReactNode } from "react";

import { useColorScheme } from "@/hooks/use-color-scheme";

type ColorScheme = "light" | "dark";

type ThemePreference = {
  colorScheme: ColorScheme;
  toggleColorScheme: () => void;
};

const ThemePreferenceContext = createContext<ThemePreference | null>(null);

export function ThemePreferenceProvider({ children }: { children: ReactNode }) {
  const systemScheme = useColorScheme() === "dark" ? "dark" : "light";
  const [selectedScheme, setSelectedScheme] = useState<ColorScheme | null>(null);
  const colorScheme = selectedScheme ?? systemScheme;

  function toggleColorScheme() {
    setSelectedScheme((previous) => (previous ?? systemScheme) === "dark" ? "light" : "dark");
  }

  return (
    <ThemePreferenceContext.Provider value={{ colorScheme, toggleColorScheme }}>
      {children}
    </ThemePreferenceContext.Provider>
  );
}

export function useThemePreference() {
  const preference = useContext(ThemePreferenceContext);
  if (!preference) {
    throw new Error("useThemePreference requiere ThemePreferenceProvider");
  }
  return preference;
}
