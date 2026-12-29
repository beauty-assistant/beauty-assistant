import { authResponseSchema } from '@beauty/shared';
import { type AxiosError, create, type InternalAxiosRequestConfig, isAxiosError } from 'axios';
import { API_URL } from '@/constants/env';
import { useSessionStore } from '@/stores/session';

type RequestConfig = InternalAxiosRequestConfig & { isRetry?: boolean };

const options = { baseURL: API_URL, timeout: 15_000 };

/** Requests that don't need a signed-in user: sign-in, sign-up, refresh. */
export const publicApi = create(options);

/** Requests of a signed-in user: adds the access token and renews it when it expires. */
export const api = create(options);

api.interceptors.request.use((config) => {
  const token = useSessionStore.getState().tokens?.accessToken;
  if (token) {
    config.headers.set('Authorization', `Bearer ${token}`);
  }
  return config;
});

api.interceptors.response.use(undefined, async (error: AxiosError) => {
  const config = error.config as RequestConfig | undefined;
  if (error.response?.status !== 401 || !config || config.isRetry) {
    throw error;
  }
  await refreshSession();
  config.isRetry = true;
  return api(config);
});

let refreshPromise: Promise<void> | null = null;

/** Several requests can get a 401 at once, but the refresh token works only once: share one call. */
function refreshSession(): Promise<void> {
  refreshPromise ??= requestNewTokens().finally(() => {
    refreshPromise = null;
  });
  return refreshPromise;
}

async function requestNewTokens(): Promise<void> {
  const { tokens, signIn, signOut } = useSessionStore.getState();
  try {
    const { data } = await publicApi.post('/auth/refresh', null, {
      headers: { 'refresh-token': tokens?.refreshToken },
    });
    await signIn(authResponseSchema.parse(data));
  } catch (error) {
    // Only a rejected token ends the session. Without internet the user stays signed in.
    if (isAxiosError(error) && error.response?.status === 401) {
      await signOut();
    }
    throw error;
  }
}
