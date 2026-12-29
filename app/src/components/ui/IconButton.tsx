import { ActivityIndicator, Pressable, StyleSheet } from 'react-native';
import { colors, radius, shadows } from '@/constants/theme';
import { Icon, type IconName } from './Icon';

export interface IconButtonProps {
  icon: IconName;
  /** Read aloud by screen readers: the button has no visible text. */
  label: string;
  onPress: () => void;
  /**
   * `overlay` is slightly transparent, for buttons on top of a photo.
   * `subtle` and `primary` are for a white card, `subtleOnDark` and `primaryOnDark` for the dark one.
   */
  variant?: 'solid' | 'overlay' | 'subtle' | 'primary' | 'subtleOnDark' | 'primaryOnDark';
  size?: 'md' | 'sm';
  /** Shows a spinner and ignores presses. */
  loading?: boolean;
  disabled?: boolean;
}

export function IconButton({
  icon,
  label,
  onPress,
  variant = 'solid',
  size = 'md',
  loading = false,
  disabled = false,
}: IconButtonProps) {
  const color = variant === 'primary' || variant === 'subtleOnDark' ? 'onPrimary' : 'text';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: disabled || loading, busy: loading }}
      disabled={disabled || loading}
      hitSlop={size === 'sm' ? 6 : undefined}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        size === 'sm' && styles.small,
        styles[variant],
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      {loading ? (
        <ActivityIndicator size="small" color={colors[color]} />
      ) : (
        <Icon name={icon} size={size === 'sm' ? 15 : 20} color={color} />
      )}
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
  },
  small: { width: 32, height: 32 },
  solid: { backgroundColor: colors.surface, ...shadows.sm },
  overlay: { backgroundColor: colors.surfaceOverlay, ...shadows.sm },
  subtle: { backgroundColor: colors.surfaceMuted },
  primary: { backgroundColor: colors.primary },
  subtleOnDark: { backgroundColor: colors.primaryOverlay },
  primaryOnDark: { backgroundColor: colors.surface },
  pressed: { opacity: 0.7 },
  disabled: { opacity: 0.5 },
});
