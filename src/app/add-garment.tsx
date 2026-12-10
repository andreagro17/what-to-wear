import { GARMENT_CATEGORIES } from "@/constants/garment-categories";
import { GARMENT_COLORS } from "@/constants/garment-colors";
import { useTheme } from "@/hooks/use-theme";
import { useState } from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Image } from "expo-image";
import * as ImagePicker from "expo-image-picker";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Spacing } from "@/constants/theme";

type GarmentCategory = (typeof GARMENT_CATEGORIES)[number];
export default function AddGarmentScreen() {
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [category, setCategory] = useState<GarmentCategory | null>(null);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [color, setColor] = useState("");
  const [isColorOpen, setIsColorOpen] = useState(false);
  const theme = useTheme();
  async function takePhoto() {
    setPhotoError(null);

    try {
      if (Platform.OS !== "web") {
        const permission = await ImagePicker.requestCameraPermissionsAsync();

        if (!permission.granted) {
          setPhotoError(
            "Necesitamos permiso para usar la cámara. Revisa los ajustes del dispositivo.",
          );
          return;
        }
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ["images"],
        quality: 1,
      });

      if (!result.canceled && result.assets[0]) {
        setImageUri(result.assets[0].uri);
      }
    } catch {
      setPhotoError("No se ha podido abrir la cámara. Inténtalo de nuevo.");
    }
  }
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView edges={["bottom"]} style={styles.container}>
        <ScrollView contentContainerStyle={styles.content}>
          <ThemedText type="title">Añadir prenda</ThemedText>

          <ThemedText themeColor="textSecondary">
            Una foto y una categoría. Así de sencillo.
          </ThemedText>
          <ThemedText type="smallBold">Fotografía</ThemedText>

          <ThemedView type="backgroundElement" style={styles.photoPlaceholder}>
            {photoError && (
              <ThemedText accessibilityRole="alert">{photoError}</ThemedText>
            )}
            {imageUri ? (
              <Image
                source={{ uri: imageUri }}
                style={styles.photoPreview}
                contentFit="contain"
                accessibilityLabel="Foto seleccionada de la prenda"
              />
            ) : (
              <ThemedText>Añade una foto de tu prenda</ThemedText>
            )}
          </ThemedView>

          <View style={styles.photoActions}>
            <Pressable
              accessibilityRole="button"
              onPress={takePhoto}
              style={styles.photoButton}
            >
              <ThemedText style={styles.photoButtonText}>Hacer foto</ThemedText>
            </Pressable>

            <Pressable disabled style={styles.photoButton}>
              <ThemedText style={styles.photoButtonText}>
                Elegir imagen
              </ThemedText>
            </Pressable>
          </View>
          <View style={styles.selectors}>
            <View style={styles.selectorColumn}>
              <ThemedText type="smallBold">Categoría</ThemedText>
              <ThemedView type="backgroundElement" style={styles.categoryContainer}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`Categoría: ${category ?? "sin seleccionar"}`}
                  accessibilityState={{ expanded: isCategoryOpen }}
                  onPress={() => {
                    setIsColorOpen(false);
                    setIsCategoryOpen((open) => !open);
                  }}
                  style={styles.categoryPlaceholder}
                >
                  <ThemedText numberOfLines={1} style={styles.selectorValue}>
                    {category ?? "Seleccionar"}
                  </ThemedText>
                  <ThemedText themeColor="textSecondary">
                    {isCategoryOpen ? "▴" : "▾"}
                  </ThemedText>
                </Pressable>

                {isCategoryOpen && (
                  <ScrollView
                    nestedScrollEnabled
                    style={[styles.categoryList, { backgroundColor: theme.backgroundElement }]}
                  >
                    {GARMENT_CATEGORIES.map((item) => (
                      <Pressable
                        key={item}
                        accessibilityRole="button"
                        accessibilityState={{ selected: category === item }}
                        onPress={() => {
                          setCategory(item);
                          setIsCategoryOpen(false);
                        }}
                        style={styles.categoryOption}
                      >
                        <ThemedText>{item}</ThemedText>
                      </Pressable>
                    ))}
                  </ScrollView>
                )}
              </ThemedView>
            </View>

            <View style={styles.selectorColumn}>
              <ThemedText type="smallBold">Color (opcional)</ThemedText>
              <ThemedView type="backgroundElement" style={styles.categoryContainer}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`Color: ${color || "sin especificar"}`}
                  accessibilityState={{ expanded: isColorOpen }}
                  onPress={() => {
                    setIsCategoryOpen(false);
                    setIsColorOpen((open) => !open);
                  }}
                  style={styles.categoryPlaceholder}
                >
                  <ThemedText numberOfLines={1} style={styles.selectorValue}>
                    {color || "Seleccionar"}
                  </ThemedText>
                  <ThemedText themeColor="textSecondary">
                    {isColorOpen ? "▴" : "▾"}
                  </ThemedText>
                </Pressable>

                {isColorOpen && (
                  <ScrollView
                    nestedScrollEnabled
                    style={[styles.categoryList, { backgroundColor: theme.backgroundElement }]}
                  >
                    <Pressable
                      accessibilityRole="button"
                      accessibilityState={{ selected: !color }}
                      onPress={() => {
                        setColor("");
                        setIsColorOpen(false);
                      }}
                      style={styles.categoryOption}
                    >
                      <ThemedText>Sin especificar</ThemedText>
                    </Pressable>
                    {GARMENT_COLORS.map((item) => (
                      <Pressable
                        key={item}
                        accessibilityRole="button"
                        accessibilityState={{ selected: color === item }}
                        onPress={() => {
                          setColor(item);
                          setIsColorOpen(false);
                        }}
                        style={styles.categoryOption}
                      >
                        <ThemedText>{item}</ThemedText>
                      </Pressable>
                    ))}
                  </ScrollView>
                )}
              </ThemedView>
            </View>
          </View>
        </ScrollView>
        <Pressable disabled style={styles.saveButton}>
          <ThemedText style={styles.saveButtonText}>Guardar prenda</ThemedText>
        </Pressable>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.five,
    paddingBottom: Spacing.five,
    gap: Spacing.three,
  },
  photoPlaceholder: {
    minHeight: 180,
    alignItems: "center",
    justifyContent: "center",
    padding: Spacing.four,
  },
  photoActions: {
    flexDirection: "row",
    gap: Spacing.three,
  },
  photoButton: {
    flex: 1,
    minHeight: 52,
    backgroundColor: "#E5E5E5",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: Spacing.two,
  },

  photoButtonText: {
    color: "#242424",
    textAlign: "center",
  },
  selectors: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: Spacing.three,
    zIndex: 10,
  },
  selectorColumn: {
    flex: 1,
    minWidth: 0,
    gap: Spacing.two,
  },
  selectorValue: {
    flex: 1,
  },
  categoryPlaceholder: {
    minHeight: 52,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.three,
  },
  categoryContainer: {
    position: "relative",
    zIndex: 10,
  },
  saveButton: {
    minHeight: 52,
    backgroundColor: "#242424",
    alignItems: "center",
    justifyContent: "center",
  },

  saveButtonText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
  categoryOption: {
    minHeight: 48,
    justifyContent: "center",
    paddingHorizontal: Spacing.three,
  },
  categoryList: {
    position: "absolute",
    top: "100%",
    left: 0,
    right: 0,
    maxHeight: 192,
    zIndex: 10,
    elevation: 10,
  },
  photoPreview: {
    width: "100%",
    height: 132,
  },
  footer: {
    paddingHorizontal: Spacing.four,
    paddingBottom: Spacing.three,
  },
});
