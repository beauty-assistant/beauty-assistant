import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon } from '@/components/ui/icon';
import { LanguageChip } from '@/components/ui/language-chip';
import { Text } from '@/components/ui/text';
import { Colors, MaxContentWidth, ScreenPadding, Shadows } from '@/constants/theme';

export default function WelcomeScreen() {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      bounces={false}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[styles.screen, { paddingBottom: insets.bottom + 24 }]}>
      <Image source={require('@/assets/images/auth/welcome-hero.jpg')} contentFit="cover" style={styles.hero} />
      <View style={[styles.language, { top: insets.top + 12 }]}>
        <LanguageChip />
      </View>

      <View style={styles.content}>
        <View style={styles.badge}>
          <Text size={12} weight="medium" color={Colors.muted}>
            Beauty Assistant
          </Text>
        </View>
        <Text size={24} weight="light" accessibilityRole="header" style={styles.title}>
          {'Ваш персональний\n'}
          <Text size={24} weight="semibold" style={styles.title}>
            {"б'юті-асистент"}
          </Text>
        </Text>
        <Text color={Colors.muted}>
          Записи клієнтів, каталог процедур та доглядові засоби в одному спокійному просторі.
        </Text>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Увійти в кабінет"
          onPress={() => router.push('/sign-in')}
          style={({ pressed }) => [styles.signIn, pressed && styles.pressed]}>
          <Image source={require('@/assets/images/auth/product.jpg')} style={styles.product} />
          <Text weight="medium" style={styles.signInText}>
            Увійти в кабінет
          </Text>
          <Icon name="chevrons" size={18} color={Colors.muted} />
        </Pressable>

        <Pressable
          accessibilityRole="button"
          hitSlop={12}
          onPress={() => router.push('/sign-up')}
          style={({ pressed }) => [styles.signUp, pressed && styles.pressed]}>
          <Text size={12} weight="medium" style={styles.underline}>
            Створити профіль
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flexGrow: 1, width: '100%', maxWidth: MaxContentWidth, alignSelf: 'center' },
  hero: { width: '100%', aspectRatio: 390 / 500 },
  language: { position: 'absolute', right: ScreenPadding },
  content: {
    flexGrow: 1,
    justifyContent: 'flex-end',
    gap: 8,
    paddingHorizontal: ScreenPadding,
    // On short phones the text starts on the faded bottom of the photo.
    marginTop: -40,
  },
  badge: {
    alignSelf: 'flex-start',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 6,
    backgroundColor: Colors.card,
    boxShadow: Shadows.card,
  },
  title: { letterSpacing: -0.6 },
  signIn: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 16,
    borderRadius: 28,
    paddingLeft: 6,
    paddingRight: 20,
    backgroundColor: Colors.card,
    boxShadow: Shadows.card,
  },
  product: { width: 44, height: 44, borderRadius: 22 },
  signInText: { flex: 1 },
  signUp: { alignSelf: 'center', paddingVertical: 12 },
  underline: { textDecorationLine: 'underline' },
  pressed: { opacity: 0.7 },
});
