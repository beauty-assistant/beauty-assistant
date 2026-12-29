import type { User } from '@beauty/shared';
import { CardField, Icon } from '@/components/ui';
import { formatPhone } from '@/utils/phone';
import { LabeledValue, Row, Section } from './Section';
import { useSaveProfile } from './useSaveProfile';
import { useSectionEdit } from './useSectionEdit';

const CONTACTS = [
  {
    name: 'email',
    label: 'Email',
    icon: 'mail-outline',
    prefix: undefined,
    keyboard: 'email-address',
  },
  { name: 'instagram', label: 'Instagram', icon: 'instagram', prefix: '@', keyboard: 'default' },
  { name: 'telegram', label: 'Telegram', icon: 'telegram', prefix: '@', keyboard: 'default' },
] as const;

export function ContactsSection({ user }: { user: User }) {
  const edit = useSectionEdit<{ email: string; instagram: string; telegram: string }>(
    useSaveProfile(),
  );
  const values = edit.values;

  return (
    <Section
      title="Контакти"
      error={edit.formError}
      edit={{
        editing: values !== null,
        saving: edit.saving,
        onEdit: () =>
          edit.start({
            email: user.email ?? '',
            instagram: user.instagram ?? '',
            telegram: user.telegram ?? '',
          }),
        onCancel: edit.cancel,
        onSave: edit.submit,
      }}
    >
      {/* The phone is the login, it can't be changed here. */}
      <Row icon="phone" trailing={<Icon name="lock" size={16} color="textSecondary" />}>
        <LabeledValue label="Телефон · логін" value={formatPhone(user.telephone)} />
      </Row>
      {CONTACTS.map(({ name, label, icon, prefix, keyboard }) => (
        <Row key={name} icon={icon}>
          {values ? (
            <CardField
              label={label}
              prefix={prefix}
              value={values[name]}
              onChangeText={(value) => edit.change({ [name]: value })}
              error={edit.errors[name]}
              keyboardType={keyboard}
              autoCapitalize="none"
              autoCorrect={false}
            />
          ) : (
            <LabeledValue label={label} value={user[name] && `${prefix ?? ''}${user[name]}`} />
          )}
        </Row>
      ))}
    </Section>
  );
}
