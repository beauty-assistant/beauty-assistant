import { StyleSheet, View } from 'react-native';
import { AppText, Button } from '@/components/ui';
import { colors, layout, spacing } from '@/constants/theme';

interface ConnectionErrorProps {
  loading: boolean;
  onRetry: () => void;
}

/** Instead of a screen whose data could not be loaded. */
export function ConnectionError({ loading, onRetry }: ConnectionErrorProps) {
  return (
    <View style={styles.screen}>
      <AppText variant="titleLarge" style={styles.text}>
        Немає зв’язку
      </AppText>
      <AppText color="textSecondary" style={styles.text}>
        Не вдалося завантажити ваш кабінет. Перевірте інтернет і спробуйте ще раз.
      </AppText>
      <Button title="Спробувати ще раз" loading={loading} onPress={onRetry} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    width: '100%',
    maxWidth: layout.maxWidth,
    alignSelf: 'center',
    justifyContent: 'center',
    gap: 12,
    paddingHorizontal: spacing.page,
    backgroundColor: colors.background,
  },
  text: { textAlign: 'center' },
});
