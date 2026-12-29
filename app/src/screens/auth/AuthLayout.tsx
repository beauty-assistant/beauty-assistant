import { Image } from 'expo-image';
import { useCanGoBack, useRouter } from 'expo-router';
import { type ReactNode, useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LanguageSwitcher } from '@/components/common';
import { AppText, IconButton, TextLink } from '@/components/ui';
import { colors, radius, shadows, spacing } from '@/constants/theme';

/** Size of the photo block in Figma: the mesh is drawn for exactly this frame. */
const FRAME_RATIO = 390 / 530;
const SHEET_OVERLAP = 32;

interface AuthLayoutProps {
  children: ReactNode;
  footer: { text: string; linkTitle: string; onPress: () => void };
}

/** Photo on top, panel with a form at the bottom. Shared by sign-in and sign-up. */
export function AuthLayout({ children, footer }: AuthLayoutProps) {
  const router = useRouter();
  const canGoBack = useCanGoBack();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const [heroHeight, setHeroHeight] = useState(0);

  // The photo and the mesh scale together, so the mesh always stays on the face.
  const frameHeight = Math.max(heroHeight, width / FRAME_RATIO);
  const frameWidth = frameHeight * FRAME_RATIO;

  return (
    <View style={styles.screen}>
      <KeyboardAwareScrollView
        bottomOffset={spacing.lg}
        bounces={false}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ minHeight: height }}
      >
        <View
          style={styles.hero}
          onLayout={(event) => setHeroHeight(event.nativeEvent.layout.height)}
        >
          <View
            style={[
              styles.frame,
              { width: frameWidth, height: frameHeight, left: (width - frameWidth) / 2 },
            ]}
          >
            <Image
              source={require('@/assets/images/auth/portrait.png')}
              style={StyleSheet.absoluteFill}
              contentFit="cover"
              accessible={false}
            />
            <Image
              source={require('@/assets/images/auth/face-mesh.svg')}
              style={StyleSheet.absoluteFill}
              contentFit="fill"
              accessible={false}
            />
          </View>
          <View style={styles.fade} />
          <View style={styles.handle} />
        </View>

        <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, spacing.lg) }]}>
          {children}
          <View style={styles.footer}>
            <AppText color="textSecondary">{footer.text}</AppText>
            <TextLink title={footer.linkTitle} onPress={footer.onPress} />
          </View>
        </View>
      </KeyboardAwareScrollView>

      <View style={[styles.header, { top: insets.top + spacing.sm }]} pointerEvents="box-none">
        {canGoBack ? (
          <IconButton icon="arrow-left" label="Назад" variant="overlay" onPress={router.back} />
        ) : (
          <View />
        )}
        <LanguageSwitcher />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  // Takes the space the form leaves free. On small screens the page scrolls instead.
  hero: { flexGrow: 1, flexBasis: 240, overflow: 'hidden' },
  frame: { position: 'absolute', top: 0 },
  fade: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 80,
    experimental_backgroundImage:
      'linear-gradient(to bottom, rgba(243, 244, 241, 0), rgba(243, 244, 241, 0.35))',
  },
  handle: {
    position: 'absolute',
    bottom: SHEET_OVERLAP + spacing.sm,
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: radius.full,
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
  },
  sheet: {
    marginTop: -SHEET_OVERLAP,
    paddingTop: spacing.lg,
    paddingHorizontal: spacing.page,
    gap: spacing.lg,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    backgroundColor: colors.background,
    ...shadows.sheet,
  },
  footer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  header: {
    position: 'absolute',
    left: spacing.page,
    right: spacing.page,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
