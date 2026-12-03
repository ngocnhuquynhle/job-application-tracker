import { Stack } from "expo-router";
import { COLORS } from "../constants/color";
import { ApplicationProvider } from "../context/ApplicationContext";

export default function RootLayout() {
  return (
    <ApplicationProvider>
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: COLORS.background,
          },
          headerTintColor: COLORS.primary,
          headerTitleStyle: {
            fontWeight: "bold",
          },
          headerShadowVisible: false,
          contentStyle: {
            backgroundColor: COLORS.background,
          },
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            title: "Career Journey",
          }}
        />

        <Stack.Screen
          name="application"
          options={{
            title: "Application",
          }}
        />
      </Stack>
    </ApplicationProvider>
  );
}
