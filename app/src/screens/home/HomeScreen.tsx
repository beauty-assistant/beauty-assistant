import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppText, Button, ScreenTitle } from '@/components/ui';
import { colors, spacing } from '@/constants/theme';
import { useCurrentUser, useSignOut } from '@/queries';
import { getErrorText } from '@/utils/apiErrors';

/** Placeholder until the dashboard is built: shows that sign-in works. */
export function HomeScreen() {
  const { data: user, error, refetch } = useCurrentUser();
  const { mutate: signOut, isPending } = useSignOut();

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.content}>
        {user ? (
          <ScreenTitle text="Вітаю," accent={user.firstName} subtitle={user.telephone} />
        ) : error ? (
          <>
            <AppText>{getErrorText(error)}</AppText>
            <Button title="Спробувати ще раз" onPress={() => refetch()} />
          </>
        ) : (
          <ActivityIndicator color={colors.primary} />
        )}
      </View>
      <Button
        title="Вийти"
        variant="secondary"
        loading={isPending}
        onPress={() => signOut()}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: spacing.page, backgroundColor: colors.background },
  content: { flex: 1, justifyContent: 'center', gap: spacing.md },
});
