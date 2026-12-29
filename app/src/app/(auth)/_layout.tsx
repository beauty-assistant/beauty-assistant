import { Stack } from 'expo-router';

// Opened by a deep link to sign-up, "back" still leads to sign-in.
export const unstable_settings = { anchor: 'sign-in' };

export default function AuthRoutesLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
