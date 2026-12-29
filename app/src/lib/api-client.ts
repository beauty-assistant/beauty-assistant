import { type AuthResponse, authResponseSchema, type AuthTokens } from '@beauty/shared';

import { clearTokens, loadTokens, saveTokens } from '@/session/token-storage';

import { API_URL } from './config';

const TIMEOUT_MS = 15_000;

/** The api answered with an error status. */
export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

/** The api did not answer: no connection, timeout or no address configured. */
export class NetworkError extends Error {}

interface Schema<T> {
  parse(value: unknown): T;
}

interface RequestOptions<T> {
  method?: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
  body?: unknown;
  /** Omit it when the response has no body. */
  schema?: Schema<T>;
}

let tokens: AuthTokens | null = null;
let refreshing: Promise<void> | null = null;
let onSessionEnd: (() => void) | null = null;

/** Called when the refresh token is no longer accepted. */
export function setSessionEndListener(listener: (() => void) | null): void {
  onSessionEnd = listener;
}

/** Reads the stored session. Returns false when there is none. */
export async function restoreTokens(): Promise<boolean> {
  tokens ??= await loadTokens();
  return tokens !== null;
}

export async function setTokens(next: AuthTokens): Promise<void> {
  tokens = next;
  await saveTokens(next);
}

export async function dropTokens(): Promise<void> {
  tokens = null;
  await clearTokens();
}

async function send(
  path: string,
  { method = 'GET', body }: RequestOptions<unknown>,
  headers: Record<string, string>,
): Promise<Response> {
  if (!API_URL) {
    throw new NetworkError('EXPO_PUBLIC_API_URL is not set');
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    return await fetch(`${API_URL}${path}`, {
      method,
      headers: {
        ...(body !== undefined && { 'Content-Type': 'application/json' }),
        ...headers,
      },
      body: body === undefined ? undefined : JSON.stringify(body),
      // The app sends tokens in headers. The api prefers cookies, so an old one must not get in.
      credentials: 'omit',
      signal: controller.signal,
    });
  } catch (error) {
    throw new NetworkError(error instanceof Error ? error.message : 'Request failed');
  } finally {
    clearTimeout(timer);
  }
}

async function read<T>(response: Response, schema?: Schema<T>): Promise<T> {
  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as { message?: unknown } | null;
    throw new ApiError(
      response.status,
      typeof body?.message === 'string' ? body.message : `HTTP ${response.status}`,
    );
  }
  return schema ? schema.parse(await response.json()) : (undefined as T);
}

/** Sign-in and sign-up: no tokens are sent. */
export async function publicRequest<T>(path: string, options: RequestOptions<T>): Promise<T> {
  return read(await send(path, options, {}), options.schema);
}

async function refresh(current: AuthTokens): Promise<void> {
  try {
    const next: AuthResponse = await read(
      await send('/auth/refresh', { method: 'POST' }, { 'refresh-token': current.refreshToken.token }),
      authResponseSchema,
    );
    // The user may have signed out while the request was running.
    if (tokens === current) {
      await setTokens(next);
    }
  } catch (error) {
    // Only a rejected token ends the session. Without a connection the user stays signed in.
    if (error instanceof ApiError && error.status === 401 && tokens === current) {
      await dropTokens();
      onSessionEnd?.();
    }
    throw error;
  }
}

/** Request of the signed-in user. Refreshes the access token once when it has expired. */
export async function request<T>(path: string, options: RequestOptions<T> = {}): Promise<T> {
  const used = tokens;
  if (!used) {
    throw new ApiError(401, 'Not signed in');
  }

  const response = await send(path, options, authorization(used));
  if (response.status !== 401) {
    return read(response, options.schema);
  }

  // Refresh tokens work only once, so parallel requests share one refresh.
  if (tokens === used) {
    refreshing ??= refresh(used).finally(() => {
      refreshing = null;
    });
  }
  await refreshing;

  if (!tokens) {
    throw new ApiError(401, 'Not signed in');
  }
  return read(await send(path, options, authorization(tokens)), options.schema);
}

const authorization = ({ accessToken }: AuthTokens) => ({
  Authorization: `Bearer ${accessToken.token}`,
});
