import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Colors, MaxContentWidth, NavBarSpace, ScreenPadding } from '@/constants/theme';

import { ScreenHeader } from './ui/screen-header';
import { Text } from './ui/text';

/** Stands in for a section that is not built yet. */
export function ComingSoon({ section, title }: { section: string; title: [string, string] }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.screen, { paddingTop: insets.top + 12, paddingBottom: insets.bottom + NavBarSpace }]}>
      <ScreenHeader section={section} title={title} />
      <View style={styles.center}>
        <Text color={Colors.muted}>Цей розділ ще в розробці</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    paddingHorizontal: ScreenPadding,
  },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
