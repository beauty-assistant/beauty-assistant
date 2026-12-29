import Constants from 'expo-constants';

const PRODUCTION_API_URL = 'https://beauty-assistance-production.up.railway.app';
const LOCAL_API_PORT = 3001;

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
  const host = Constants.expoConfig?.hostUri?.split(':')[0] ?? 'localhost';
  return `http://${host}:${LOCAL_API_PORT}`;
}

export const API_URL = getApiUrl();
