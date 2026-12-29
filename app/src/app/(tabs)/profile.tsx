import { useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AboutSection } from '@/components/profile/about-section';
import { AddressSection } from '@/components/profile/address-section';
import { ContactsSection } from '@/components/profile/contacts-section';
import { ExperienceSection } from '@/components/profile/experience-section';
import { LinkSection } from '@/components/profile/link-section';
import { MainSection } from '@/components/profile/main-section';
import { WorkingHoursSection } from '@/components/profile/working-hours-section';
import { KeyboardScrollView } from '@/components/ui/keyboard-scroll-view';
import { ScreenHeader } from '@/components/ui/screen-header';
import { Text } from '@/components/ui/text';
import { Colors, MaxContentWidth, NavBarSpace, ScreenPadding } from '@/constants/theme';
import { dayMonth } from '@/lib/format';
import { useSession } from '@/session/session';

export default function ProfileScreen() {
  const { user, signOut } = useSession();
  const insets = useSafeAreaInsets();
  const [leaving, setLeaving] = useState(false);

  // Signing out clears the user a moment before the router closes this screen.
  if (!user) {
    return null;
  }

  return (
    <KeyboardScrollView
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + 12, paddingBottom: insets.bottom + NavBarSpace },
      ]}>
      <ScreenHeader section="Профіль" title={['Мій', 'профіль']} />
      <MainSection user={user} />
      <LinkSection user={user} />
      <AboutSection user={user} />
      <ExperienceSection user={user} />
      <WorkingHoursSection />
      <ContactsSection user={user} />
      <AddressSection user={user} />
      <Text size={12} color={Colors.muted} style={styles.updated}>
        Профіль оновлено {dayMonth(user.updatedAt)}
      </Text>
      <Pressable
        accessibilityRole="button"
        disabled={leaving}
        hitSlop={8}
        onPress={() => {
          setLeaving(true);
          void signOut();
        }}
        style={({ pressed }) => [styles.signOut, (pressed || leaving) && styles.pressed]}>
        <Text weight="medium">Вийти з акаунта</Text>
      </Pressable>
    </KeyboardScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    gap: 16,
    paddingHorizontal: ScreenPadding,
  },
  updated: { textAlign: 'center' },
  signOut: { alignSelf: 'center', paddingVertical: 8, paddingHorizontal: 16 },
  pressed: { opacity: 0.6 },
});
