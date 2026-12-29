import type { Meta, StoryObj } from '@storybook/react-native';
import { View } from 'react-native';
import { spacing, typography } from '@/constants/theme';
import { AppText } from './AppText';

const meta = {
  title: 'UI/AppText',
  component: AppText,
  args: { children: 'Вітаю, Аліно' },
} satisfies Meta<typeof AppText>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Body: Story = {};

export const AllVariants: Story = {
  render: () => (
    <View style={{ gap: spacing.md }}>
      {(Object.keys(typography) as (keyof typeof typography)[]).map((variant) => (
        <AppText key={variant} variant={variant}>
          {variant}: Вітаю, Аліно
        </AppText>
      ))}
    </View>
  ),
};
