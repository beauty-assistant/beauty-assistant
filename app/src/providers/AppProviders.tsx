import { QueryClientProvider } from '@tanstack/react-query';
import type { ReactNode } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { queryClient } from '@/queries';

/** Everything the screens need around them. */
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <GestureHandlerRootView>
      <QueryClientProvider client={queryClient}>
        <KeyboardProvider>{children}</KeyboardProvider>
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
}
