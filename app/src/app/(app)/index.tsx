import { Redirect } from 'expo-router';

/** The app opens on the profile until the dashboard is built. */
export default function AppIndex() {
  return <Redirect href="/profile" />;
}
