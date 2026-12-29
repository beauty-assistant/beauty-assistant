import type { User } from '@beauty/shared';
import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import { Icon, type IconName } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { TextField } from '@/components/ui/text-field';
import { Colors } from '@/constants/theme';
import { experience } from '@/lib/format';

import { SectionControls, SectionError, styles as section } from './section';
import { useSaveProfile } from './use-save-profile';
import { useSectionEdit } from './use-section-edit';

/** Photo, name and specialization. The photo can't be changed yet: the api has no upload. */
export function MainSection({ user }: { user: User }) {
  const edit = useSectionEdit<{ firstName: string; lastName: string; specialization: string }>(useSaveProfile());
  const values = edit.values;

  return (
    <View style={[section.card, styles.card]}>
      <View style={styles.top}>
        <Avatar user={user} />
        <View style={styles.texts}>
          <Text size={20} weight="semibold">
            {user.firstName} {user.lastName}
          </Text>
          <Text color={Colors.muted}>{user.specialization ?? 'Додайте спеціалізацію'}</Text>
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
              <TextField
                tone="card"
                label="Ім'я"
                value={values.firstName}
                onChangeText={(firstName) => edit.change({ firstName })}
                error={edit.errors.firstName}
              />
            </View>
            <View style={styles.name}>
              <TextField
                tone="card"
                label="Прізвище"
                value={values.lastName}
                onChangeText={(lastName) => edit.change({ lastName })}
                error={edit.errors.lastName}
              />
            </View>
          </View>
          <TextField
            tone="card"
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
                {`${experience(user.practiceStartedAt)} досвіду`}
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
      <Text size={24} weight="medium" color={Colors.onMint}>
        {`${user.firstName[0] ?? ''}${user.lastName[0] ?? ''}`.toUpperCase()}
      </Text>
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

function Chip({ icon, accent = false, children }: { icon: IconName; accent?: boolean; children: string }) {
  const color = accent ? Colors.onMint : Colors.ink;
  return (
    <View style={[styles.chip, accent && styles.accent]}>
      <Icon name={icon} size={14} color={color} />
      <Text size={12} weight="medium" color={color} numberOfLines={1} style={styles.chipText}>
        {children}
      </Text>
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
    backgroundColor: Colors.mint,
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
    backgroundColor: Colors.subtle,
  },
  accent: { backgroundColor: Colors.mint },
  chipText: { flexShrink: 1 },
});
