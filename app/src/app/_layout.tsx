import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { colors } from '@/constants/theme';
import { useAppFonts } from '@/hooks/useAppFonts';
import { AppProviders } from '@/providers/AppProviders';
import { useSessionStore } from '@/stores/session';

// Keep the splash screen until the fonts and the saved session are ready.
void SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const areFontsReady = useAppFonts();
  const status = useSessionStore((state) => state.status);
  const restore = useSessionStore((state) => state.restore);
  const isReady = areFontsReady && status !== 'loading';

  useEffect(() => {
    void restore();
  }, [restore]);

  useEffect(() => {
    if (isReady) {
      SplashScreen.hide();
    }
  }, [isReady]);

  if (!isReady) {
    return null;
  }

  return (
    <AppProviders>
      <StatusBar style="dark" />
      {/* Signing in or out flips the guards, and the router switches the screens by itself. */}
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Protected guard={status === 'signedIn'}>
          <Stack.Screen name="(app)" />
        </Stack.Protected>
        <Stack.Protected guard={status === 'signedOut'}>
          <Stack.Screen name="(auth)" />
        </Stack.Protected>
      </Stack>
    </AppProviders>
  );
}
