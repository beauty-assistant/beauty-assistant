import type { User } from '@beauty/shared';
import { CardField } from '@/components/ui';
import { LabeledValue, Row, Section } from './Section';
import { useSaveProfile } from './useSaveProfile';
import { useSectionEdit } from './useSectionEdit';

export function AddressSection({ user }: { user: User }) {
  const edit = useSectionEdit<{ city: string; address: string }>(useSaveProfile());
  const values = edit.values;

  return (
    <Section
      title="Адреса"
      error={edit.formError}
      edit={{
        editing: values !== null,
        saving: edit.saving,
        onEdit: () => edit.start({ city: user.city ?? '', address: user.address ?? '' }),
        onCancel: edit.cancel,
        onSave: edit.submit,
      }}
    >
      <Row icon="pin">
        {values ? (
          <>
            <CardField
              label="Місто"
              value={values.city}
              onChangeText={(city) => edit.change({ city })}
              error={edit.errors.city}
              maxLength={100}
            />
            <CardField
              label="Адреса студії"
              value={values.address}
              onChangeText={(address) => edit.change({ address })}
              error={edit.errors.address}
              maxLength={200}
            />
          </>
        ) : (
          <LabeledValue label={user.city ?? 'Місто та адреса студії'} value={user.address} />
        )}
      </Row>
    </Section>
  );
}
