import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function CreateOutfitScreen() {
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView edges={["bottom"]} style={styles.container}>
        <ThemedText type="title" accessibilityRole="header"></ThemedText>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
