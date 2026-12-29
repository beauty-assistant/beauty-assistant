import type { Meta, StoryObj } from '@storybook/react-native';
import { useState } from 'react';
import { PhoneField } from './PhoneField';

const meta = {
  title: 'UI/PhoneField',
  component: PhoneField,
  args: { label: 'Номер телефону' },
  // The field formats what is typed, so it needs somewhere to keep the value.
  render: function Render(args) {
    const [value, setValue] = useState(args.value ?? '');
    return <PhoneField {...args} value={value} onChangeText={setValue} />;
  },
} satisfies Meta<typeof PhoneField>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Empty: Story = {};

export const Filled: Story = { args: { value: '+38 (067) 123-45-67' } };

export const WithError: Story = { args: { value: '+38 (067', error: 'Введіть номер повністю' } };
