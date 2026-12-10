import { Image } from "expo-image";
import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

export default function HomeScreen() {
  const theme = useTheme();

  return (
    <ThemedView style={styles.container}>
      <ThemedView style={{ flex: 1 }}>
        <SafeAreaView edges={["bottom"]} style={styles.safeArea}>
          <ScrollView contentContainerStyle={styles.content}>
            <View style={styles.heading}>
              <View style={styles.brand}>
                <Image
                  source={require("../../assets/LogoXL.png")}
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
                <View
                  style={[styles.divider, { backgroundColor: theme.text }]}
                />
                <ThemedText style={styles.subtitle}>
                  Tu armario digital, cada día.
                </ThemedText>
              </View>
            </View>
          </ScrollView>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.navigate("/add-garment")}
            style={styles.primaryButton}
          >
            <ThemedText style={styles.primaryButtonText}>Empezar</ThemedText>
          </Pressable>
        </SafeAreaView>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  brand: {
    alignItems: "center",
    gap: Spacing.one,
  },
  divider: {
    height: 1,
    width: 40,
    alignSelf: "center",
  },
  logo: {
    width: 55,
    height: 40,
    alignSelf: "center",
  },
  title: {
    fontSize: 30,
    lineHeight: 94,
    fontWeight: "100",
    textTransform: "uppercase",
    textAlign: "center",
  },
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    paddingVertical: Spacing.five,
    paddingHorizontal: Spacing.four,
  },
  heading: {
    flexGrow: 1,
    justifyContent: "center",
    gap: Spacing.three,
  },
  subtitle: {
    paddingTop: Spacing.four,
    fontWeight: "100",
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
});
