import type { User } from '@beauty/shared';
import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';
import { AppText, CardField, Icon, type IconName } from '@/components/ui';
import { colors } from '@/constants/theme';
import { formatExperience } from '@/utils/format';
import { SectionControls, SectionError, styles as section } from './Section';
import { useSaveProfile } from './useSaveProfile';
import { useSectionEdit } from './useSectionEdit';

/** Photo, name and specialization. The photo can't be changed yet: the api has no upload. */
export function MainSection({ user }: { user: User }) {
  const edit = useSectionEdit<{ firstName: string; lastName: string; specialization: string }>(
    useSaveProfile(),
  );
  const values = edit.values;

  return (
    <View style={[section.card, styles.card]}>
      <View style={styles.top}>
        <Avatar user={user} />
        <View style={styles.texts}>
          <AppText variant="titleLarge">
            {user.firstName} {user.lastName}
          </AppText>
          <AppText color="textSecondary">{user.specialization ?? 'Додайте спеціалізацію'}</AppText>
        </View>
        <SectionControls
          name="Основне"
          editing={values !== null}
          saving={edit.saving}
          onEdit={() =>
            edit.start({
              firstName: user.firstName,
              lastName: user.lastName,
              specialization: user.specialization ?? '',
            })
          }
          onCancel={edit.cancel}
          onSave={edit.submit}
        />
      </View>

      {values ? (
        <View style={styles.fields}>
          <View style={styles.names}>
            <View style={styles.name}>
              <CardField
                label="Ім'я"
                value={values.firstName}
                onChangeText={(firstName) => edit.change({ firstName })}
                error={edit.errors.firstName}
              />
            </View>
            <View style={styles.name}>
              <CardField
                label="Прізвище"
                value={values.lastName}
                onChangeText={(lastName) => edit.change({ lastName })}
                error={edit.errors.lastName}
              />
            </View>
          </View>
          <CardField
            label="Спеціалізація"
            placeholder="Наприклад, бровист · візажист"
            value={values.specialization}
            onChangeText={(specialization) => edit.change({ specialization })}
            error={edit.errors.specialization}
            maxLength={100}
          />
        </View>
      ) : (
        (user.practiceStartedAt || user.city) && (
          <View style={styles.chips}>
            {user.practiceStartedAt && (
              <Chip icon="award" accent>
                {`${formatExperience(user.practiceStartedAt)} досвіду`}
              </Chip>
            )}
            {user.city && <Chip icon="pin">{user.city}</Chip>}
          </View>
        )
      )}
      <SectionError>{edit.formError}</SectionError>
    </View>
  );
}

function Avatar({ user }: { user: User }) {
  return (
    <View style={styles.avatar}>
      <AppText variant="avatar" color="onAccent">
        {`${user.firstName[0] ?? ''}${user.lastName[0] ?? ''}`.toUpperCase()}
      </AppText>
      {user.photo && (
        <Image
          source={user.photo}
          contentFit="cover"
          accessibilityLabel="Фото профілю"
          style={StyleSheet.absoluteFill}
        />
      )}
    </View>
  );
}

function Chip({
  icon,
  accent = false,
  children,
}: {
  icon: IconName;
  accent?: boolean;
  children: string;
}) {
  const color = accent ? 'onAccent' : 'text';
  return (
    <View style={[styles.chip, accent && styles.accent]}>
      <Icon name={icon} size={14} color={color} />
      <AppText variant="labelSmall" color={color} numberOfLines={1} style={styles.chipText}>
        {children}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { gap: 16 },
  top: { flexDirection: 'row', alignItems: 'flex-start', gap: 16 },
  texts: { flex: 1, gap: 2 },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accent,
  },
  fields: { gap: 10 },
  names: { flexDirection: 'row', gap: 8 },
  name: { flex: 1 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  chip: {
    height: 28,
    maxWidth: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderRadius: 14,
    paddingHorizontal: 12,
    backgroundColor: colors.surfaceMuted,
  },
  accent: { backgroundColor: colors.accent },
  chipText: { flexShrink: 1 },
});
