import { BIO_MAX_LENGTH, type User } from '@beauty/shared';
import { AppText, CardField } from '@/components/ui';
import { Section } from './Section';
import { useSaveProfile } from './useSaveProfile';
import { useSectionEdit } from './useSectionEdit';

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
      }}
    >
      {values ? (
        <CardField
          hideLabel
          multiline
          label="Про мене"
          placeholder="Розкажіть про свій досвід і стиль роботи"
          value={bio}
          onChangeText={(value) => edit.change({ bio: value })}
          error={edit.errors.bio}
          maxLength={BIO_MAX_LENGTH}
          footer={
            <AppText variant="bodySmall" color="textSecondary" style={{ textAlign: 'right' }}>
              {bio.length} / {BIO_MAX_LENGTH}
            </AppText>
          }
        />
      ) : (
        <AppText color={user.bio ? 'text' : 'textSecondary'}>
          {user.bio ?? 'Розкажіть клієнтам про себе: досвід, стиль, матеріали.'}
        </AppText>
      )}
    </Section>
  );
}
