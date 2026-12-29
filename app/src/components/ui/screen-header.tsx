import { StyleSheet, View } from 'react-native';

import { Colors } from '@/constants/theme';

import { LanguageChip } from './language-chip';
import { Text } from './text';

interface ScreenHeaderProps {
  section: string;
  /** The title is set in two weights: light start and bold end. */
  title: [string, string];
}

export function ScreenHeader({ section, title: [start, end] }: ScreenHeaderProps) {
  return (
    <View style={styles.header}>
      <View style={styles.texts}>
        <Text size={12} color={Colors.muted}>
          Beauty Assistant · {section}
        </Text>
        <Text size={24} accessibilityRole="header">
          {start}{' '}
          <Text size={24} weight="semibold">
            {end}
          </Text>
        </Text>
      </View>
      <LanguageChip />
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  texts: { flexShrink: 1 },
});
