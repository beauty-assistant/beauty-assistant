import { Pressable, StyleSheet } from 'react-native';
import { colors, radius, shadows } from '@/constants/theme';
import { Icon, type IconName } from './Icon';

export interface IconButtonProps {
  icon: IconName;
  /** Read aloud by screen readers: the button has no visible text. */
  label: string;
  onPress: () => void;
  /** `overlay` is slightly transparent, for buttons on top of a photo. */
  variant?: 'solid' | 'overlay';
}

export function IconButton({ icon, label, onPress, variant = 'solid' }: IconButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        variant === 'overlay' && styles.overlay,
        pressed && styles.pressed,
      ]}
    >
      <Icon name={icon} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    ...shadows.sm,
  },
  overlay: { backgroundColor: colors.surfaceOverlay },
  pressed: { opacity: 0.7 },
});
