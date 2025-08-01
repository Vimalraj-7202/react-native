import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  return (
    <>
      {/* ✅ Global status bar visible on all screens */}
      <StatusBar style="dark" backgroundColor="#ffffff" translucent={false} />

      <Stack>
        {/* Hide header on login screen */}
        <Stack.Screen name="index" options={{ headerShown: false }} />

        {/* Custom title for calculator page */}
        <Stack.Screen name="calculator/index" options={{ title: "Calculator" }} />

        {/* Custom title for About page */}
        <Stack.Screen name="about/index" options={{ title: "About" }} />
      </Stack>
    </>
  );
}
