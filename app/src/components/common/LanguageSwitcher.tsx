import { Pressable, StyleSheet } from 'react-native';
import { AppText, Icon } from '@/components/ui';
import { colors, radius, shadows } from '@/constants/theme';
import { showComingSoon } from '@/utils/comingSoon';

/** Only Ukrainian for now: the button is in place, the choice comes with translations. */
export function LanguageSwitcher() {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Мова: українська"
      hitSlop={8}
      onPress={() => showComingSoon('Вибір мови')}
      style={({ pressed }) => [styles.chip, pressed && styles.pressed]}
    >
      <Icon name="globe" size={16} />
      <AppText variant="labelSmall">UA</AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.full,
    backgroundColor: colors.surfaceOverlay,
    ...shadows.sm,
  },
  pressed: { opacity: 0.7 },
});
