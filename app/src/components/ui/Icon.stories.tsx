import type { Meta, StoryObj } from '@storybook/react-native';
import { StyleSheet, View } from 'react-native';
import { spacing } from '@/constants/theme';
import { AppText } from './AppText';
import { Icon, iconNames } from './Icon';

const meta = {
  title: 'UI/Icon',
  component: Icon,
  args: { name: 'eye', size: 24 },
} satisfies Meta<typeof Icon>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Single: Story = {};

export const AllIcons: Story = {
  render: () => (
    <View style={styles.list}>
      {iconNames.map((name) => (
        <View key={name} style={styles.row}>
          <Icon name={name} size={24} />
          <AppText>{name}</AppText>
        </View>
      ))}
    </View>
  ),
};

const styles = StyleSheet.create({
  list: { gap: spacing.md },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
});
