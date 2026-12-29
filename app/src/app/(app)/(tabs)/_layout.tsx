import { Tabs } from 'expo-router';
import { NavBar } from '@/components/common';
import { colors } from '@/constants/theme';

export default function TabsLayout() {
  return (
    <Tabs
      tabBar={(props) => <NavBar {...props} />}
      screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: colors.background } }}
    >
      <Tabs.Screen name="dashboard" />
      <Tabs.Screen name="profile" />
      <Tabs.Screen name="calendar" />
      <Tabs.Screen name="services" />
      <Tabs.Screen name="products" />
    </Tabs>
  );
}
