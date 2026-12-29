import { StyleSheet, View } from 'react-native';
import { fonts, spacing } from '@/constants/theme';
import { AppText } from './AppText';

export interface ScreenTitleProps {
  /** Light first part: «Новий». */
  text: string;
  /** Bold second part: «профіль». */
  accent: string;
  subtitle?: string;
}

/** The two-weight heading used across the app: «Новий **профіль**». */
export function ScreenTitle({ text, accent, subtitle }: ScreenTitleProps) {
  return (
    <View style={styles.container}>
      <AppText variant="headline" accessibilityRole="header">
        {text} <AppText style={styles.accent}>{accent}</AppText>
      </AppText>
      {subtitle && (
        <AppText variant="bodySmall" color="textSecondary">
          {subtitle}
        </AppText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexShrink: 1, gap: spacing.xs },
  accent: { fontFamily: fonts.semiBold, fontSize: 24, lineHeight: 30, letterSpacing: -0.2 },
});
