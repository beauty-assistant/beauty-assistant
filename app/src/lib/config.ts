import Constants from 'expo-constants';
import { Platform } from 'react-native';

/** In development the api runs on the same computer as Metro, so a phone reaches it by the same host. */
function devUrl(port: number): string | null {
  if (!__DEV__) {
    return null;
  }
  const metroHost = Constants.expoConfig?.hostUri?.split(':')[0];
  const host = Platform.OS === 'web' ? 'localhost' : (metroHost ?? 'localhost');
  return `http://${host}:${port}`;
}

const withoutTrailingSlash = (url: string | null) => url?.replace(/\/+$/, '') ?? null;

/** `null` when a production build was made without EXPO_PUBLIC_API_URL. */
export const API_URL = withoutTrailingSlash(process.env.EXPO_PUBLIC_API_URL || devUrl(3001));

/** The master's page is `<WEB_URL>/<slug>`. */
export const WEB_URL = withoutTrailingSlash(process.env.EXPO_PUBLIC_WEB_URL || devUrl(3000));
