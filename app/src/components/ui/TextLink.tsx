import { Pressable, StyleSheet } from 'react-native';
import { AppText } from './AppText';

export interface TextLinkProps {
  title: string;
  onPress: () => void;
  /** `subtle` is small and grey, for links next to a field label. */
  variant?: 'default' | 'subtle';
}

export function TextLink({ title, onPress, variant = 'default' }: TextLinkProps) {
  const isSubtle = variant === 'subtle';

  return (
    <Pressable
      accessibilityRole="link"
      hitSlop={12}
      onPress={onPress}
      style={({ pressed }) => pressed && styles.pressed}
    >
      <AppText
        variant={isSubtle ? 'labelSmall' : 'label'}
        color={isSubtle ? 'textSecondary' : 'text'}
        style={!isSubtle && styles.underline}
      >
        {title}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  underline: { textDecorationLine: 'underline' },
  pressed: { opacity: 0.6 },
});
