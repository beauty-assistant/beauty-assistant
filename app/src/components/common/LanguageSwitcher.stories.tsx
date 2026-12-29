import type { Meta, StoryObj } from '@storybook/react-native';
import { View } from 'react-native';
import { LanguageSwitcher } from './LanguageSwitcher';

const meta = {
  title: 'Common/LanguageSwitcher',
  component: LanguageSwitcher,
  // As in a screen header: as wide as its content.
  render: () => (
    <View style={{ alignItems: 'flex-start' }}>
      <LanguageSwitcher />
    </View>
  ),
} satisfies Meta<typeof LanguageSwitcher>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
