import { ActivityIndicator, Pressable, StyleSheet } from 'react-native';

import { Colors } from '@/constants/theme';

import { Text } from './text';

interface ButtonProps {
  title: string;
  onPress: () => void;
  loading?: boolean;
}

/** Main action of a screen. */
export function Button({ title, onPress, loading = false }: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ disabled: loading, busy: loading }}
      disabled={loading}
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
      {loading ? (
        <ActivityIndicator size="small" color={Colors.white} />
      ) : (
        <Text weight="medium" color={Colors.white}>
          {title}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 46,
    borderRadius: 23,
    paddingHorizontal: 24,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.dark,
  },
  pressed: { opacity: 0.85 },
});
