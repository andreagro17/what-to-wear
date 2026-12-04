import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";

import { router, usePathname } from "expo-router";

import { ThemedText } from "@/components/themed-text";
import { Spacing } from "@/constants/theme";
import { useThemePreference } from "@/context/theme-preference";
import { useTheme } from "@/hooks/use-theme";

export function AppHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const theme = useTheme();
  const { colorScheme, toggleColorScheme } = useThemePreference();

  return (
    <>
      <View
        style={[styles.header, { borderBottomColor: theme.backgroundSelected }]}
      >
        {pathname !== "/" && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Volver atrás"
            onPress={() => {
              setMenuOpen(false);

              if (router.canGoBack()) {
                router.back();
              } else {
                router.replace("/");
              }
            }}
            style={styles.menuButton}
          >
            <ThemedText style={styles.menuIcon}>‹</ThemedText>
          </Pressable>
        )}
        <ThemedText font="display" style={styles.headerTitle}>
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
          style={[styles.menu, { borderBottomColor: theme.backgroundSelected }]}
        >
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              setMenuOpen(false);
              router.navigate("/");
            }}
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
    </>
  );
}

const styles = StyleSheet.create({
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
});
