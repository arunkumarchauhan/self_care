import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";

import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { CustomBackButton } from "../components/ui/custom_back_button";

export const unstable_settings = {
  anchor: "(tabs)",
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <Stack initialRouteName="(tabs)">
        <Stack.Screen
          name="(tabs)"
          options={{
            headerShown: false,
            contentStyle: {
              backgroundColor: DefaultTheme.colors.background,
            },
          }}
        />
        <Stack.Screen name="splash" options={{ headerShown: false }} />

        <Stack.Screen name="onboarding" options={{ headerShown: false }} />
        <Stack.Screen name="user_detail" options={{ headerShown: false }} />
        <Stack.Screen name="sign_in" options={{ headerShown: false }} />
        <Stack.Screen name="sign_up" options={{ headerShown: false }} />
        <Stack.Screen name="otp_screen" options={{ headerShown: false }} />
        <Stack.Screen
          name="confirm_appointment"
          options={{
            headerShown: true,
            headerStyle: {
              backgroundColor: Colors.light.white, // This sets the color for the whole top bar
            },
            headerTitle: "",
            headerShadowVisible: false,
            headerLeft: () => <CustomBackButton />,
          }}
        />

        <Stack.Screen
          name="visit_screen"
          options={{
            headerShown: true,
            headerStyle: {
              backgroundColor: Colors.light.white, // This sets the color for the whole top bar
            },
            headerTitle: "",
            headerShadowVisible: false,
            headerLeft: () => <CustomBackButton />,
          }}
        />

        <Stack.Screen
          name="payment_options_screen"
          options={{
            headerShown: true,
            headerStyle: {
              backgroundColor: Colors.light.grayScale3, // This sets the color for the whole top bar
            },
            headerTitle: "",
            headerShadowVisible: false,
            headerLeft: () => <CustomBackButton />,
          }}
        />
        <Stack.Screen
          name="thank_you_screen"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="modal"
          options={{ presentation: "modal", title: "Modal" }}
        />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
