import { router } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

export default function HomeScreen() {
  const theme = useTheme();
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView edges={["bottom"]} style={styles.safeArea}>
        <View
          style={[styles.weather, { backgroundColor: theme.backgroundElement }]}
        >
          <ThemedText
            type="title"
            accessibilityRole="header"
            style={styles.temperature}
          >
            --º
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
  },
  temperature: {
    fontSize: 64,
    lineHeight: 68,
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
