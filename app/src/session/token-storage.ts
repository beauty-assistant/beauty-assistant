import { type AuthTokens, authTokensSchema } from '@beauty/shared';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const KEY = 'auth-tokens';

/** Keychain / Keystore on phones. The web build has no secure storage, so it uses localStorage. */
export async function loadTokens(): Promise<AuthTokens | null> {
  try {
    const raw =
      Platform.OS === 'web' ? localStorage.getItem(KEY) : await SecureStore.getItemAsync(KEY);
    return raw ? authTokensSchema.parse(JSON.parse(raw)) : null;
  } catch {
    // Unreadable or outdated value: the user signs in again.
    return null;
  }
}

export async function saveTokens({ accessToken, refreshToken }: AuthTokens): Promise<void> {
  const raw = JSON.stringify({ accessToken, refreshToken });
  if (Platform.OS === 'web') {
    localStorage.setItem(KEY, raw);
  } else {
    await SecureStore.setItemAsync(KEY, raw);
  }
}

export async function clearTokens(): Promise<void> {
  if (Platform.OS === 'web') {
    localStorage.removeItem(KEY);
  } else {
    await SecureStore.deleteItemAsync(KEY);
  }
}
