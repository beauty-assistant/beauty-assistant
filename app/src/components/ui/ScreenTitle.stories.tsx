import type { Meta, StoryObj } from '@storybook/react-native';
import { ScreenTitle } from './ScreenTitle';

const meta = {
  title: 'UI/ScreenTitle',
  component: ScreenTitle,
  args: { text: 'Новий', accent: 'профіль' },
} satisfies Meta<typeof ScreenTitle>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithSubtitle: Story = { args: { subtitle: 'Створіть кабінет у Beauty Assistant' } };
