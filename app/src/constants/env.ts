import Constants from 'expo-constants';

const PRODUCTION_API_URL = 'https://beauty-assistance-production.up.railway.app';
const LOCAL_API_PORT = 3001;
const LOCAL_WEB_PORT = 3000;

/** Address of a server on the computer that runs Expo. */
function getLocalUrl(port: number): string {
  const host = Constants.expoConfig?.hostUri?.split(':')[0] ?? 'localhost';
  return `http://${host}:${port}`;
}

/**
 * On a phone `localhost` is the phone itself, so in development the api is looked up on the computer
 * that runs Expo (`hostUri` is its address, e.g. `192.168.0.10:8081`).
 */
function getApiUrl(): string {
  if (process.env.EXPO_PUBLIC_API_URL) {
    return process.env.EXPO_PUBLIC_API_URL;
  }
  if (!__DEV__) {
    return PRODUCTION_API_URL;
  }
  return getLocalUrl(LOCAL_API_PORT);
}

/** `null` in a production build made without EXPO_PUBLIC_WEB_URL: the public page has no address yet. */
function getWebUrl(): string | null {
  const url = process.env.EXPO_PUBLIC_WEB_URL || (__DEV__ ? getLocalUrl(LOCAL_WEB_PORT) : null);
  return url?.replace(/\/+$/, '') ?? null;
}

export const API_URL = getApiUrl();

/** The master's public page is `<WEB_URL>/<slug>`. */
export const WEB_URL = getWebUrl();
