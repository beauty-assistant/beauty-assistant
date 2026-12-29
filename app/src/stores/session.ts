import type { AuthTokens } from '@beauty/shared';
import { create } from 'zustand';
import { type StoredTokens, tokenStorage } from '@/api/tokenStorage';

interface SessionState {
  /** `loading` until the saved tokens are read at startup. */
  status: 'loading' | 'signedOut' | 'signedIn';
  tokens: StoredTokens | null;
  restore: () => Promise<void>;
  signIn: (tokens: AuthTokens) => Promise<void>;
  signOut: () => Promise<void>;
}

/** Who is signed in. The root layout picks the screens to show by `status`. */
export const useSessionStore = create<SessionState>((set) => ({
  status: 'loading',
  tokens: null,

  restore: async () => {
    const tokens = await tokenStorage.get();
    set({ tokens, status: tokens ? 'signedIn' : 'signedOut' });
  },

  signIn: async ({ accessToken, refreshToken }) => {
    const tokens = { accessToken: accessToken.token, refreshToken: refreshToken.token };
    await tokenStorage.set(tokens);
    set({ tokens, status: 'signedIn' });
  },

  signOut: async () => {
    set({ tokens: null, status: 'signedOut' });
    await tokenStorage.clear();
  },
}));
