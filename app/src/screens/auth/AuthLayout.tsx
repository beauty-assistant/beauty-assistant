import { Image } from 'expo-image';
import { useCanGoBack, useRouter } from 'expo-router';
import { type ReactNode, useState } from 'react';
import { Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import { GestureDetector } from 'react-native-gesture-handler';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import Animated from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LanguageSwitcher } from '@/components/common';
import { AppText, IconButton, TextLink } from '@/components/ui';
import { colors, radius, shadows, spacing } from '@/constants/theme';
import { useExpandableSheet } from './useExpandableSheet';

/** Size of the photo block in Figma: the mesh is drawn for exactly this frame. */
const FRAME_RATIO = 390 / 530;
const SHEET_OVERLAP = 32;
const HEADER_HEIGHT = 44;
const HANDLE_AREA_HEIGHT = 44;

interface AuthLayoutProps {
  children: ReactNode;
  footer: { text: string; linkTitle: string; onPress: () => void };
}

/**
 * Photo on top, panel with a form at the bottom. Shared by sign-in and sign-up.
 * A swipe up opens the panel to the full screen, a swipe down puts it back.
 */
export function AuthLayout({ children, footer }: AuthLayoutProps) {
  const router = useRouter();
  const canGoBack = useCanGoBack();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const [heroHeight, setHeroHeight] = useState(0);

  // The photo and the mesh scale together, so the mesh always stays on the face.
  const frameHeight = Math.max(heroHeight, width / FRAME_RATIO);
  const frameWidth = frameHeight * FRAME_RATIO;

  // The opened panel stops right under the header buttons.
  const headerTop = insets.top + spacing.sm;
  const expandedTop = headerTop + HEADER_HEIGHT + spacing.md;
  const expandDistance = Math.max(heroHeight - SHEET_OVERLAP - expandedTop, 0);
  const sheet = useExpandableSheet(expandDistance);

  return (
    <View style={styles.screen}>
      <KeyboardAwareScrollView
        bottomOffset={spacing.lg}
        bounces={false}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ minHeight: height }}
      >
        <GestureDetector gesture={sheet.gesture}>
          <View style={styles.content}>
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
            </View>

            <Animated.View style={sheet.animatedStyle}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={sheet.isExpanded ? 'Згорнути форму' : 'Розгорнути форму'}
                accessibilityState={{ expanded: sheet.isExpanded }}
                onPress={sheet.toggle}
                style={styles.handleArea}
              >
                <View style={styles.handle} />
              </Pressable>
              <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, spacing.lg) }]}>
                {children}
                <View style={styles.footer}>
                  <AppText color="textSecondary">{footer.text}</AppText>
                  <TextLink title={footer.linkTitle} onPress={footer.onPress} />
                </View>
              </View>
              {/* Covers the photo under the opened panel. */}
              <View style={[styles.sheetExtension, { height: expandDistance }]} />
            </Animated.View>
          </View>
        </GestureDetector>
      </KeyboardAwareScrollView>

      <View style={[styles.header, { top: headerTop }]} pointerEvents="box-none">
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
  // Hides the part of the panel that waits below the screen.
  content: { flexGrow: 1, overflow: 'hidden' },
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
  // Bigger than the handle itself, so it is easy to hit with a finger.
  handleArea: {
    alignSelf: 'center',
    justifyContent: 'flex-end',
    height: HANDLE_AREA_HEIGHT,
    marginTop: -(HANDLE_AREA_HEIGHT + SHEET_OVERLAP),
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.sm,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: radius.full,
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
  },
  sheet: {
    paddingTop: spacing.lg,
    paddingHorizontal: spacing.page,
    gap: spacing.lg,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    backgroundColor: colors.background,
    ...shadows.sheet,
  },
  sheetExtension: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    backgroundColor: colors.background,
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
