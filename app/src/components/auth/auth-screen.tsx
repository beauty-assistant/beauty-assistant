import { Image } from 'expo-image';
import { type Href, router } from 'expo-router';
import { type ReactNode, useState } from 'react';
import { type LayoutChangeEvent, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon } from '@/components/ui/icon';
import { KeyboardScrollView } from '@/components/ui/keyboard-scroll-view';
import { LanguageChip } from '@/components/ui/language-chip';
import { Text } from '@/components/ui/text';
import { Colors, MaxContentWidth, ScreenPadding, Shadows } from '@/constants/theme';

interface AuthScreenProps {
  title: [string, string];
  subtitle: string;
  /** Link under the form to the other auth screen. */
  footer: { text: string; link: string; href: Href };
  children: ReactNode;
}

/** Width to height of the portrait. */
const HERO_RATIO = 390 / 530;
const SHEET_RADIUS = 28;

/** Portrait with a form sheet over it: sign-in and sign-up. */
export function AuthScreen({ title: [start, end], subtitle, footer, children }: AuthScreenProps) {
  const insets = useSafeAreaInsets();
  const [heroScale, setHeroScale] = useState(1);

  // On tall screens the portrait is enlarged to reach under the round corners of the sheet.
  const fitHero = ({ nativeEvent: { layout } }: LayoutChangeEvent) =>
    setHeroScale(Math.max(1, ((layout.height + SHEET_RADIUS) * HERO_RATIO) / layout.width));

  return (
    <View style={styles.screen}>
      <View style={[styles.hero, { transform: [{ scale: heroScale }] }]}>
        <Image source={require('@/assets/images/auth/portrait.jpg')} contentFit="cover" style={StyleSheet.absoluteFill} />
        <Image source={require('@/assets/images/auth/face-contour.svg')} contentFit="cover" style={StyleSheet.absoluteFill} />
      </View>

      <KeyboardScrollView bounces={false} contentContainerStyle={styles.scroll}>
        <View style={styles.spacer} onLayout={fitHero}>
          <View style={styles.handle} />
        </View>
        <View style={[styles.sheet, { paddingBottom: insets.bottom + 24 }]}>
          <View style={styles.heading}>
            <Text size={24} weight="light" accessibilityRole="header">
              {start}{' '}
              <Text size={24} weight="semibold">
                {end}
              </Text>
            </Text>
            <Text size={12} color={Colors.muted}>
              {subtitle}
            </Text>
          </View>
          <View style={styles.form}>{children}</View>
          <View style={styles.footer}>
            <Text color={Colors.muted}>{footer.text}</Text>
            <Pressable accessibilityRole="link" hitSlop={12} onPress={() => router.replace(footer.href)}>
              <Text weight="medium" style={styles.link}>
                {footer.link}
              </Text>
            </Pressable>
          </View>
        </View>
      </KeyboardScrollView>

      <View style={[styles.header, { top: insets.top + 8 }]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Назад"
          onPress={() => (router.canGoBack() ? router.back() : router.replace('/welcome'))}
          style={({ pressed }) => [styles.back, pressed && styles.pressed]}>
          <Icon name="back" size={20} />
        </Pressable>
        <LanguageChip />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, overflow: 'hidden', width: '100%', maxWidth: MaxContentWidth, alignSelf: 'center' },
  hero: { position: 'absolute', top: 0, left: 0, right: 0, aspectRatio: HERO_RATIO, transformOrigin: 'top' },
  header: {
    position: 'absolute',
    left: ScreenPadding,
    right: ScreenPadding,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    pointerEvents: 'box-none',
  },
  back: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.9)',
    boxShadow: Shadows.card,
  },
  pressed: { opacity: 0.7 },
  scroll: { flexGrow: 1 },
  // Keeps a part of the portrait visible when the form is taller than the screen.
  spacer: { flexGrow: 1, minHeight: 160, alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 8 },
  handle: { width: 40, height: 4, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.85)' },
  sheet: {
    gap: 16,
    borderTopLeftRadius: SHEET_RADIUS,
    borderTopRightRadius: SHEET_RADIUS,
    paddingTop: 24,
    paddingHorizontal: ScreenPadding,
    backgroundColor: Colors.background,
    boxShadow: Shadows.sheet,
  },
  heading: { gap: 4 },
  form: { gap: 8 },
  footer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 6, paddingTop: 4 },
  link: { textDecorationLine: 'underline' },
});
