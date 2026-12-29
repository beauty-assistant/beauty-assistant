import type { Tabs } from 'expo-router';
import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon, type IconName } from '@/components/ui';
import { colors, shadows } from '@/constants/theme';

type TabBarProps = Parameters<NonNullable<ComponentProps<typeof Tabs>['tabBar']>>[0];

const TABS: Record<string, { icon: IconName; label: string }> = {
  dashboard: { icon: 'nav-home', label: 'Дашборд' },
  profile: { icon: 'nav-profile', label: 'Профіль' },
  calendar: { icon: 'nav-calendar', label: 'Календар' },
  services: { icon: 'nav-services', label: 'Послуги' },
  products: { icon: 'nav-products', label: 'Товари' },
};

/** Floating pill at the bottom of the main screens. */
export function NavBar({ state, emitter, navigateToTab }: TabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.position, { bottom: Math.max(insets.bottom, 12) + 8 }]}>
      <View accessibilityRole="tablist" style={styles.bar}>
        {state.routes.map((route, index) => {
          const tab = TABS[route.name];
          if (!tab) return null;
          const focused = state.index === index;

          return (
            <Pressable
              key={route.key}
              accessibilityRole="tab"
              accessibilityLabel={tab.label}
              accessibilityState={{ selected: focused }}
              onPress={() => {
                const event = emitter.emit({
                  type: 'tabPress',
                  target: route.key,
                  canPreventDefault: true,
                });
                if (!focused && !event.defaultPrevented) {
                  navigateToTab(route.key);
                }
              }}
              style={({ pressed }) => [
                styles.tab,
                focused && styles.focused,
                pressed && styles.pressed,
              ]}
            >
              <Icon name={tab.icon} size={21} color={focused ? 'onPrimary' : 'text'} />
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // The strip beside the pill lets touches through to the screen.
  position: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
    pointerEvents: 'box-none',
  },
  bar: {
    flexDirection: 'row',
    gap: 6,
    padding: 8,
    borderRadius: 32,
    backgroundColor: 'rgba(255,255,255,0.95)',
    ...shadows.nav,
  },
  tab: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surfaceMuted,
  },
  focused: { backgroundColor: colors.primary },
  pressed: { opacity: 0.7 },
});
