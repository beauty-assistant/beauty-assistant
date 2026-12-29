import type { AuthResponse, SignInDto, SignUpDto, User } from '@beauty/shared';
import { createContext, type PropsWithChildren, use, useCallback, useEffect, useMemo, useState } from 'react';

import { api } from '@/lib/api';
import { ApiError, dropTokens, restoreTokens, setSessionEndListener, setTokens } from '@/lib/api-client';

type SessionState =
  | { status: 'loading' | 'signedOut'; user: null }
  /** There is a stored session, but the api can't be reached to load the user. */
  | { status: 'unavailable'; user: null }
  | { status: 'signedIn'; user: User };

type Session = SessionState & {
  signIn: (data: SignInDto) => Promise<void>;
  signUp: (data: SignUpDto) => Promise<void>;
  signOut: () => Promise<void>;
  retry: () => void;
  /** Puts the updated profile returned by the api into the session. */
  setUser: (user: User) => void;
};

const SessionContext = createContext<Session | null>(null);

export function useSession(): Session {
  const session = use(SessionContext);
  if (!session) {
    throw new Error('useSession must be used inside SessionProvider');
  }
  return session;
}

const SIGNED_OUT: SessionState = { status: 'signedOut', user: null };

async function loadSession(): Promise<SessionState> {
  if (!(await restoreTokens())) {
    return SIGNED_OUT;
  }
  try {
    return { status: 'signedIn', user: await api.me() };
  } catch (error) {
    return error instanceof ApiError && error.status === 401
      ? SIGNED_OUT
      : { status: 'unavailable', user: null };
  }
}

export function SessionProvider({ children }: PropsWithChildren) {
  const [state, setState] = useState<SessionState>({ status: 'loading', user: null });

  useEffect(() => {
    setSessionEndListener(() => setState(SIGNED_OUT));
    void loadSession().then(setState);
    return () => setSessionEndListener(null);
  }, []);

  const start = useCallback(async ({ user, ...tokens }: AuthResponse) => {
    await setTokens(tokens);
    setState({ status: 'signedIn', user });
  }, []);

  const actions = useMemo(
    () => ({
      signIn: async (data: SignInDto) => start(await api.signIn(data)),
      signUp: async (data: SignUpDto) => start(await api.signUp(data)),
      signOut: async () => {
        // Signs out on this device even when the api can't be reached.
        await api.logout().catch(() => undefined);
        await dropTokens();
        setState(SIGNED_OUT);
      },
      retry: () => {
        setState({ status: 'loading', user: null });
        void loadSession().then(setState);
      },
      setUser: (user: User) =>
        setState((current) => (current.status === 'signedIn' ? { status: 'signedIn', user } : current)),
    }),
    [start],
  );

  const value = useMemo(() => ({ ...state, ...actions }), [state, actions]);

  return <SessionContext value={value}>{children}</SessionContext>;
}
