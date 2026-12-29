import { ActivityIndicator, Pressable, StyleSheet } from 'react-native';

import { Colors } from '@/constants/theme';

import { Icon, type IconName } from './icon';

interface IconButtonProps {
  icon: IconName;
  /** Read by screen readers: the button has no visible text. */
  label: string;
  onPress: () => void;
  background?: string;
  color?: string;
  loading?: boolean;
  disabled?: boolean;
}

/** 32px circle with an icon. */
export function IconButton({
  icon,
  label,
  onPress,
  background = Colors.subtle,
  color = Colors.ink,
  loading = false,
  disabled = false,
}: IconButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: disabled || loading, busy: loading }}
      disabled={disabled || loading}
      hitSlop={6}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: background, opacity: disabled ? 0.5 : pressed ? 0.7 : 1 },
      ]}>
      {loading ? <ActivityIndicator size="small" color={color} /> : <Icon name={icon} size={15} color={color} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
});
