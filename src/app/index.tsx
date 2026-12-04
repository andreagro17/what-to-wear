import { useFonts } from "expo-font";
import { useEffect, useState } from "react";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Spacing } from "@/constants/theme";
import { useThemePreference } from "@/context/theme-preference";
import { useTheme } from "@/hooks/use-theme";

export default function HomeScreen() {
  const [fontsLoaded] = useFonts({
    PlayfairDisplay: require("../../assets/fonts/PlayfairDisplay-VariableFont_wght.ttf"),
  });
  const [interLoaded] = useFonts({
    Inter: require("../../assets/fonts/Inter-VariableFont_opsz,wght.ttf"),
  });

  const [hasMounted, setHasMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const theme = useTheme();
  const { colorScheme, toggleColorScheme } = useThemePreference();

  useEffect(() => {
    setHasMounted(true);
  }, []);

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View
          style={[
            styles.header,
            { borderBottomColor: theme.backgroundSelected },
          ]}
        >
          <ThemedText
            style={[
              styles.headerTitle,
              hasMounted && fontsLoaded ? styles.titleFont : undefined,
            ]}
          >
            ¿Qué me pongo hoy?
          </ThemedText>
          <View style={styles.headerActions}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={
                colorScheme === "dark"
                  ? "Activar tema claro"
                  : "Activar tema oscuro"
              }
              onPress={toggleColorScheme}
              style={styles.menuButton}
            >
              <ThemedText style={styles.menuIcon}>
                {colorScheme === "dark" ? "☀" : "☾"}
              </ThemedText>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={menuOpen ? "Cerrar menú" : "Abrir menú"}
              accessibilityState={{ expanded: menuOpen }}
              onPress={() => setMenuOpen((open) => !open)}
              style={styles.menuButton}
            >
              <ThemedText style={styles.menuIcon}>
                {menuOpen ? "×" : "☰"}
              </ThemedText>
            </Pressable>
          </View>
        </View>
        {menuOpen && (
          <View
            style={[
              styles.menu,
              { borderBottomColor: theme.backgroundSelected },
            ]}
          >
            <Pressable
              accessibilityRole="button"
              onPress={() => setMenuOpen(false)}
              style={styles.menuItem}
            >
              <ThemedText>Inicio</ThemedText>
            </Pressable>
            <Pressable
              disabled
              accessibilityRole="button"
              style={styles.menuItem}
            >
              <ThemedText themeColor="textSecondary">
                Mi armario · Próximamente
              </ThemedText>
            </Pressable>
            <Pressable
              disabled
              accessibilityRole="button"
              style={styles.menuItem}
            >
              <ThemedText themeColor="textSecondary">
                Mis conjuntos · Próximamente
              </ThemedText>
            </Pressable>
          </View>
        )}
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.heading}>
            <ThemedText
              type="title"
              accessibilityRole="header"
              style={[
                styles.title,
                hasMounted && fontsLoaded ? styles.titleFont : undefined,
              ]}
            >
              ¿Qué me pongo hoy?
            </ThemedText>

            <ThemedText
              style={
                hasMounted && interLoaded ? styles.subtitleFont : undefined
              }
            >
              Tu armario digital, poco a poco.
            </ThemedText>
          </View>

          <View style={styles.actions}>
            <Pressable disabled style={styles.secondaryButton}>
              <ThemedText
                style={[
                  styles.secondaryButtonText,
                  hasMounted && interLoaded ? styles.subtitleFont : undefined,
                ]}
              >
                Añadir prenda
              </ThemedText>
            </Pressable>

            <Pressable disabled style={styles.primaryButton}>
              <ThemedText
                style={[
                  styles.primaryButtonText,
                  hasMounted && interLoaded ? styles.subtitleFont : undefined,
                ]}
              >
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
  title: {
    fontSize: 90,
    lineHeight: 94,
    textTransform: "uppercase",
  },
  titleFont: {
    fontFamily: "PlayfairDisplay",
  },
  subtitleFont: {
    fontFamily: "Inter",
  },
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    minHeight: 64,
    paddingLeft: Spacing.four,
    paddingRight: Spacing.three,
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: Spacing.three,
  },
  headerTitle: {
    flexShrink: 1,
    fontSize: 16,
    fontWeight: "700",
  },
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
  },
  menuButton: {
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
  },
  menuIcon: {
    fontSize: 25,
    lineHeight: 32,
  },
  menu: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
  },
  menuItem: {
    minHeight: 48,
    justifyContent: "center",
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
