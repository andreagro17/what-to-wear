import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";

import { AppHeader } from "@/components/app-header";
import { ThemedView } from "@/components/themed-view";
import { AppFontsProvider } from "@/context/app-fonts";
import {
  ThemePreferenceProvider,
  useThemePreference,
} from "@/context/theme-preference";

export default function RootLayout() {
  return (
    <AppFontsProvider>
      <ThemePreferenceProvider>
        <RootNavigator />
      </ThemePreferenceProvider>
    </AppFontsProvider>
  );
}

function RootNavigator() {
  const { colorScheme } = useThemePreference();
  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <StatusBar style={colorScheme === "dark" ? "light" : "dark"} />

      <ThemedView style={{ flex: 1 }}>
        <SafeAreaView edges={["top", "left", "right"]} style={{ flex: 1 }}>
          <AppHeader />

          <Stack screenOptions={{ headerShown: false }} />
        </SafeAreaView>
      </ThemedView>
    </ThemeProvider>
  );
}
