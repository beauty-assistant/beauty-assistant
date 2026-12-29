import {
  Commissioner_300Light,
  Commissioner_400Regular,
  Commissioner_500Medium,
  Commissioner_600SemiBold,
} from '@expo-google-fonts/commissioner';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { ConnectionError } from '@/components/connection-error';
import { Colors } from '@/constants/theme';
import { SessionProvider, useSession } from '@/session/session';

void SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, fontsError] = useFonts({
    Commissioner_300Light,
    Commissioner_400Regular,
    Commissioner_500Medium,
    Commissioner_600SemiBold,
  });

  return (
    <SessionProvider>
      <StatusBar style="dark" />
      {/* Without the font the app still works, with the system one. */}
      <Navigation ready={fontsLoaded || fontsError !== null} />
    </SessionProvider>
  );
}

function Navigation({ ready }: { ready: boolean }) {
  const { status, retry } = useSession();
  const visible = ready && status !== 'loading';

  useEffect(() => {
    if (visible) {
      void SplashScreen.hideAsync();
    }
  }, [visible]);

  if (!visible) {
    return null;
  }
  if (status === 'unavailable') {
    return <ConnectionError onRetry={retry} />;
  }

  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: Colors.background } }}>
      <Stack.Screen name="index" />
      <Stack.Protected guard={status === 'signedOut'}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>
      <Stack.Protected guard={status === 'signedIn'}>
        <Stack.Screen name="(tabs)" />
      </Stack.Protected>
    </Stack>
  );
}
