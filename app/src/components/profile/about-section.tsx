import { BIO_MAX_LENGTH, type User } from '@beauty/shared';

import { Text } from '@/components/ui/text';
import { TextField } from '@/components/ui/text-field';
import { Colors } from '@/constants/theme';

import { Section } from './section';
import { useSaveProfile } from './use-save-profile';
import { useSectionEdit } from './use-section-edit';

export function AboutSection({ user }: { user: User }) {
  const edit = useSectionEdit<{ bio: string }>(useSaveProfile());
  const values = edit.values;
  const bio = values?.bio ?? '';

  return (
    <Section
      title="Про мене"
      error={edit.formError}
      edit={{
        editing: values !== null,
        saving: edit.saving,
        onEdit: () => edit.start({ bio: user.bio ?? '' }),
        onCancel: edit.cancel,
        onSave: edit.submit,
      }}>
      {values ? (
        <TextField
          hideLabel
          multiline
          tone="card"
          label="Про мене"
          placeholder="Розкажіть про свій досвід і стиль роботи"
          value={bio}
          onChangeText={(value) => edit.change({ bio: value })}
          error={edit.errors.bio}
          maxLength={BIO_MAX_LENGTH}
          footer={
            <Text size={12} color={Colors.muted} style={{ textAlign: 'right' }}>
              {bio.length} / {BIO_MAX_LENGTH}
            </Text>
          }
        />
      ) : (
        <Text color={user.bio ? Colors.ink : Colors.muted}>
          {user.bio ?? 'Розкажіть клієнтам про себе: досвід, стиль, матеріали.'}
        </Text>
      )}
    </Section>
  );
}
