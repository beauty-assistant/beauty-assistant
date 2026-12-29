import type { User } from '@beauty/shared';

import { TextField } from '@/components/ui/text-field';

import { LabeledValue, Row, Section } from './section';
import { useSaveProfile } from './use-save-profile';
import { useSectionEdit } from './use-section-edit';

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
      }}>
      <Row icon="pin">
        {values ? (
          <>
            <TextField
              tone="card"
              label="Місто"
              value={values.city}
              onChangeText={(city) => edit.change({ city })}
              error={edit.errors.city}
              maxLength={100}
            />
            <TextField
              tone="card"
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
