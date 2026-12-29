import { StyleSheet, View } from 'react-native';

import { Colors, MaxContentWidth, ScreenPadding } from '@/constants/theme';

import { Button } from './ui/button';
import { Text } from './ui/text';

/** The user has a session, but the profile could not be loaded at start. */
export function ConnectionError({ onRetry }: { onRetry: () => void }) {
  return (
    <View style={styles.screen}>
      <Text size={20} weight="semibold" style={styles.text}>
        {"Немає зв'язку"}
      </Text>
      <Text color={Colors.muted} style={styles.text}>
        Не вдалося завантажити ваш кабінет. Перевірте інтернет і спробуйте ще раз.
      </Text>
      <Button title="Спробувати ще раз" onPress={onRetry} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    justifyContent: 'center',
    gap: 12,
    paddingHorizontal: ScreenPadding,
    backgroundColor: Colors.background,
  },
  text: { textAlign: 'center' },
});
