import { SafeAreaProvider } from "react-native-safe-area-context";
import "../../global.css";

import { Stack } from "expo-router";
import { I18nManager } from "react-native";

I18nManager.allowRTL(true);
export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <Stack screenOptions={{ headerShown: false }} />;
    </SafeAreaProvider>
  );
}
