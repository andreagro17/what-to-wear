import { Image } from "expo-image";
import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Spacing } from "@/constants/theme";

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView edges={["bottom"]} style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.heading}>
            <Image
              source={require("../../assets/Logo.png")}
              style={styles.logo}
              contentFit="contain"
              accessibilityLabel="Logotipo de What to wear"
            />
            <ThemedText
              type="title"
              accessibilityRole="header"
              style={styles.title}
            >
              WHAT TO WEAR
            </ThemedText>

            <ThemedText>Tu armario digital, poco a poco.</ThemedText>
          </View>

          <View style={styles.actions}>
            <Pressable
              accessibilityRole="button"
              onPress={() => router.navigate("/add-garment")}
              style={styles.secondaryButton}
            >
              <ThemedText style={styles.secondaryButtonText}>
                Añadir prenda
              </ThemedText>
            </Pressable>

            <Pressable disabled style={styles.primaryButton}>
              <ThemedText style={styles.primaryButtonText}>
                Crear conjunto
              </ThemedText>
            </Pressable>
          </View>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  logo: {
    width: 72,
    height: 72,
  },
  title: {
    fontSize: 90,
    lineHeight: 94,
    textTransform: "uppercase",
  },
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    justifyContent: "space-between",
    paddingVertical: Spacing.five,
    paddingHorizontal: Spacing.four,
    gap: Spacing.three,
  },
  heading: {
    gap: Spacing.three,
  },
  actions: {
    gap: Spacing.three,
  },
  primaryButton: {
    backgroundColor: "#242424",
    borderRadius: 0,
    minHeight: 52,
    alignItems: "center",
    justifyContent: "center",
  },

  primaryButtonText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },

  secondaryButton: {
    backgroundColor: "#E5E5E5",
    borderRadius: 0,
    minHeight: 52,
    alignItems: "center",
    justifyContent: "center",
  },

  secondaryButtonText: {
    color: "#242424",
    fontWeight: "700",
  },
});
