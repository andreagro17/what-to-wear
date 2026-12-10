import { router } from "expo-router";
import { Image, Pressable, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Spacing } from "@/constants/theme";
import { getWeatherCondition } from "@/constants/weather";
import { useCurrentWeather } from "@/hooks/use-current-weather";
import { useTheme } from "@/hooks/use-theme";

export default function HomeScreen() {
  const theme = useTheme();
  const weather = useCurrentWeather();

  const condition =
    weather.status === "ready"
      ? getWeatherCondition(weather.data.weatherCode)
      : null;

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView edges={["bottom"]} style={styles.safeArea}>
        <View
          style={[styles.weather, { backgroundColor: theme.backgroundElement }]}
        >
          {condition && (
            <Image
              accessible={false}
              accessibilityLabel={condition.label}
              source={condition.image}
              resizeMode="cover"
              style={[StyleSheet.absoluteFill, styles.weatherImage]}
            />
          )}
          <ThemedText accessibilityRole="header" style={styles.temperature}>
            {weather.status === "ready"
              ? `${Math.round(weather.data.temperature)}°`
              : "--°"}
          </ThemedText>
          <ThemedText
            accessibilityLiveRegion="polite"
            style={styles.weatherLabel}
          >
            {weather.status === "loading"
              ? "Consultando el clima…"
              : weather.status === "error"
                ? weather.message
                : condition?.label}
          </ThemedText>
        </View>
        <View style={styles.wardrobe}>
          <ThemedText type="subtitle" accessibilityRole="header">
            Tu armario
          </ThemedText>
        </View>

        <View style={styles.actions}>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.navigate("/add-garment")}
            style={[styles.button, { borderWidth: 1, borderColor: theme.text }]}
          >
            <ThemedText style={styles.buttonText}>Añadir prenda</ThemedText>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.navigate("/create-outfit")}
            style={[styles.button, { backgroundColor: theme.text }]}
          >
            <ThemedText
              style={[styles.buttonText, { color: theme.background }]}
            >
              Crear conjunto
            </ThemedText>
          </Pressable>
        </View>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  weather: {
    height: "33%",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  weatherImage: {
    opacity: 0.55,
  },
  temperature: {
    fontSize: 64,
    lineHeight: 68,
  },
  weatherLabel: {
    fontSize: 18,
    fontWeight: "600",
  },
  wardrobe: {
    flex: 1,
    padding: Spacing.four,
  },
  actions: {
    padding: Spacing.four,
    gap: Spacing.three,
  },
  button: {
    minHeight: 52,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    fontWeight: "700",
  },
});
