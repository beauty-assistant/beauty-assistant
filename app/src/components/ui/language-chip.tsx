import { StyleSheet, View } from 'react-native';

import { Shadows } from '@/constants/theme';

import { Icon } from './icon';
import { Text } from './text';

/** Shows the current language. Not a button yet: Ukrainian is the only one. */
export function LanguageChip() {
  return (
    <View accessible accessibilityLabel="Мова: українська" style={styles.chip}>
      <Icon name="globe" size={15} />
      <Text size={12} weight="medium">
        UA
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    height: 32,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderRadius: 16,
    paddingHorizontal: 12,
    backgroundColor: 'rgba(255,255,255,0.95)',
    boxShadow: Shadows.card,
  },
});
