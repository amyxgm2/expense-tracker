import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";

import { useColorScheme } from "@/hooks/use-color-scheme";

// ⭐ Import your provider (TypeScript-safe)
import { ExpenseProvider } from "../src/context/ExpenseContext";

export const unstable_settings = {
  anchor: "(tabs)",
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    // ⭐ Wrap your entire navigation tree with the provider
    <ExpenseProvider>
      <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
        <Stack>
          {/* This loads your tab-based screens */}
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          {/* Prebuilt modal route */}
          <Stack.Screen
            name="modal"
            options={{ presentation: "modal", title: "Modal" }}
          />
        </Stack>

        <StatusBar style="auto" />
      </ThemeProvider>
    </ExpenseProvider>
  );
}
