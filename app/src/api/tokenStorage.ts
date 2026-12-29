import * as SecureStore from 'expo-secure-store';

const KEY = 'auth-tokens';

export interface StoredTokens {
  accessToken: string;
  refreshToken: string;
}

/** Tokens live in the encrypted system storage: Keychain on iOS, Keystore on Android. */
export const tokenStorage = {
  async get(): Promise<StoredTokens | null> {
    try {
      const value = await SecureStore.getItemAsync(KEY);
      return value ? (JSON.parse(value) as StoredTokens) : null;
    } catch {
      // Unreadable storage (e.g. restored from another device's backup): sign in again.
      return null;
    }
  },
  set: (tokens: StoredTokens) => SecureStore.setItemAsync(KEY, JSON.stringify(tokens)),
  clear: () => SecureStore.deleteItemAsync(KEY),
};
