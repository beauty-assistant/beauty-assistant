import type { Meta, StoryObj } from '@storybook/react-native';
import { TextLink } from './TextLink';

const meta = {
  title: 'UI/TextLink',
  component: TextLink,
  args: { title: 'Створити профіль', onPress: () => {} },
} satisfies Meta<typeof TextLink>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Subtle: Story = { args: { title: 'Забули пароль?', variant: 'subtle' } };
