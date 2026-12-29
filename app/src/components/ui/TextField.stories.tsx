import type { Meta, StoryObj } from '@storybook/react-native';
import { TextField } from './TextField';

const meta = {
  title: 'UI/TextField',
  component: TextField,
  args: { label: 'Ім’я', placeholder: 'Аліна' },
} satisfies Meta<typeof TextField>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Empty: Story = {};

export const Filled: Story = { args: { defaultValue: 'Аліна' } };

export const WithIcon: Story = {
  args: {
    label: 'Email',
    labelRight: 'Необов’язково',
    placeholder: 'alina@beautyassistant.ua',
    icon: 'mail',
  },
};

export const WithError: Story = { args: { error: 'Введіть ім’я' } };

export const Small: Story = { args: { size: 'sm' } };
