import { StyleSheet, View } from 'react-native';
import { AppText, ScreenTitle } from '@/components/ui';
import { LanguageSwitcher } from './LanguageSwitcher';

interface ScreenHeaderProps {
  section: string;
  /** Light first part of the title: «Мій». */
  text: string;
  /** Bold second part: «профіль». */
  accent: string;
}

/** Top of the main screens: where the user is, the title and the language. */
export function ScreenHeader({ section, text, accent }: ScreenHeaderProps) {
  return (
    <View style={styles.header}>
      <View style={styles.texts}>
        <AppText variant="bodySmall" color="textSecondary">
          Beauty Assistant · {section}
        </AppText>
        <ScreenTitle text={text} accent={accent} />
      </View>
      <LanguageSwitcher />
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  texts: { flexShrink: 1 },
});
