import { Pressable, StyleSheet, View } from 'react-native';
import { colors } from '@/constants/theme';

interface ToggleProps {
  label: string;
  value: boolean;
  onChange: (value: boolean) => void;
}

export function Toggle({ label, value, onChange }: ToggleProps) {
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityLabel={label}
      accessibilityState={{ checked: value }}
      aria-checked={value}
      hitSlop={8}
      onPress={() => onChange(!value)}
      style={[styles.track, value ? styles.on : styles.off]}
    >
      <View style={styles.thumb} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  track: { width: 36, height: 22, borderRadius: 11, padding: 2 },
  on: { alignItems: 'flex-end', backgroundColor: colors.primary },
  off: { alignItems: 'flex-start', backgroundColor: colors.toggleOff },
  thumb: { width: 18, height: 18, borderRadius: 9, backgroundColor: colors.onPrimary },
});
