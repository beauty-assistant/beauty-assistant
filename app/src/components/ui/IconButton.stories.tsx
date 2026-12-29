import type { Meta, StoryObj } from '@storybook/react-native';
import { IconButton } from './IconButton';

const meta = {
  title: 'UI/IconButton',
  component: IconButton,
  args: { icon: 'arrow-left', label: 'Назад', onPress: () => {} },
} satisfies Meta<typeof IconButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Back: Story = {};

export const Camera: Story = { args: { icon: 'camera-plus', label: 'Додати фото' } };

export const Overlay: Story = { args: { variant: 'overlay' } };
