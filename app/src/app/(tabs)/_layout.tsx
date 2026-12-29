import { Tabs } from 'expo-router';

import { NavBar } from '@/components/ui/nav-bar';
import { Colors } from '@/constants/theme';

export default function TabsLayout() {
  return (
    <Tabs
      tabBar={(props) => <NavBar {...props} />}
      screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: Colors.background } }}>
      <Tabs.Screen name="dashboard" />
      <Tabs.Screen name="profile" />
      <Tabs.Screen name="calendar" />
      <Tabs.Screen name="services" />
      <Tabs.Screen name="products" />
    </Tabs>
  );
}
