import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppText } from '@/components/ui';
import { layout, spacing } from '@/constants/theme';
import { ScreenHeader } from './ScreenHeader';

interface ComingSoonProps {
  section: string;
  text: string;
  accent: string;
}

/** Stands in for a section that is not built yet. */
export function ComingSoon({ section, text, accent }: ComingSoonProps) {
  const insets = useSafeAreaInsets();
  return (
    <View
      style={[
        styles.screen,
        { paddingTop: insets.top + 12, paddingBottom: insets.bottom + layout.navBarSpace },
      ]}
    >
      <ScreenHeader section={section} text={text} accent={accent} />
      <View style={styles.center}>
        <AppText color="textSecondary">Цей розділ ще в розробці</AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    width: '100%',
    maxWidth: layout.maxWidth,
    alignSelf: 'center',
    paddingHorizontal: spacing.page,
  },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
