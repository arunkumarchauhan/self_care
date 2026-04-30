import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';


import { useColorScheme } from '@/hooks/use-color-scheme';
import { CustomBackButton } from './visit_screen';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack initialRouteName='visit_screen'>

        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="splash" options={{ headerShown: false }} />

        <Stack.Screen name="onboarding" options={{ headerShown:false }} />
        <Stack.Screen name="user_detail" options={{ headerShown:false }} />
        <Stack.Screen name="sign_in" options={{ headerShown:false }} />
        <Stack.Screen name="sign_up" options={{ headerShown:false }} />
        <Stack.Screen name="otp_screen" options={{ headerShown:false }} />

        <Stack.Screen name="visit_screen" options={{ headerShown:false,    headerLeft: () => <CustomBackButton />,
 }}  />

        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
