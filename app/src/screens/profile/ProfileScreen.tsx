import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ConnectionError, ScreenHeader } from '@/components/common';
import { AppText, TextLink } from '@/components/ui';
import { colors, layout, spacing } from '@/constants/theme';
import { useCurrentUser, useSignOut } from '@/queries';
import { formatDayMonth } from '@/utils/format';
import { AboutSection } from './AboutSection';
import { AddressSection } from './AddressSection';
import { ContactsSection } from './ContactsSection';
import { ExperienceSection } from './ExperienceSection';
import { LinkSection } from './LinkSection';
import { MainSection } from './MainSection';
import { WorkingHoursSection } from './WorkingHoursSection';

/** The master's profile. Every section is edited and saved on its own. */
export function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const { data: user, error, isFetching, refetch } = useCurrentUser();
  const { mutate: signOut, isPending: isSigningOut } = useSignOut();

  if (!user) {
    return error ? (
      <ConnectionError loading={isFetching} onRetry={() => refetch()} />
    ) : (
      <View style={styles.loading}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  return (
    <KeyboardAwareScrollView
      bottomOffset={spacing.lg}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + 12, paddingBottom: insets.bottom + layout.navBarSpace },
      ]}
    >
      <ScreenHeader section="Профіль" text="Мій" accent="профіль" />
      <MainSection user={user} />
      <LinkSection user={user} />
      <AboutSection user={user} />
      <ExperienceSection user={user} />
      <WorkingHoursSection />
      <ContactsSection user={user} />
      <AddressSection user={user} />
      <AppText variant="bodySmall" color="textSecondary" style={styles.updated}>
        Профіль оновлено {formatDayMonth(user.updatedAt)}
      </AppText>
      <View style={styles.signOut}>
        <TextLink
          title={isSigningOut ? 'Виходимо…' : 'Вийти з акаунта'}
          onPress={() => !isSigningOut && signOut()}
        />
      </View>
    </KeyboardAwareScrollView>
  );
}

const styles = StyleSheet.create({
  loading: { flex: 1, justifyContent: 'center' },
  content: {
    width: '100%',
    maxWidth: layout.maxWidth,
    alignSelf: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.page,
  },
  updated: { textAlign: 'center' },
  signOut: { alignSelf: 'center', paddingVertical: spacing.sm },
});
