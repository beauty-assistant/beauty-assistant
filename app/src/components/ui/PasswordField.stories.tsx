import type { Meta, StoryObj } from '@storybook/react-native';
import { TextLink } from './TextLink';
import { PasswordField } from './PasswordField';

const meta = {
  title: 'UI/PasswordField',
  component: PasswordField,
  args: { label: 'Пароль', placeholder: 'Введіть пароль' },
} satisfies Meta<typeof PasswordField>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Empty: Story = {};

export const Filled: Story = { args: { defaultValue: 'Passw0rdA' } };

export const WithLink: Story = {
  args: { labelRight: <TextLink title="Забули пароль?" variant="subtle" onPress={() => {}} /> },
};

export const WithError: Story = { args: { error: 'Введіть пароль' } };
