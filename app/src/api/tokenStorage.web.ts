import type { StoredTokens } from './tokenStorage';

const KEY = 'auth-tokens';

/** Web preview only: browsers have no SecureStore. */
export const tokenStorage = {
  async get(): Promise<StoredTokens | null> {
    const value = globalThis.localStorage?.getItem(KEY);
    return value ? (JSON.parse(value) as StoredTokens) : null;
  },
  async set(tokens: StoredTokens): Promise<void> {
    globalThis.localStorage?.setItem(KEY, JSON.stringify(tokens));
  },
  async clear(): Promise<void> {
    globalThis.localStorage?.removeItem(KEY);
  },
};
