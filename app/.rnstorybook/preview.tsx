import type { Preview } from '@storybook/react-native';
import { StyleSheet, View } from 'react-native';
import { colors, spacing } from '@/constants/theme';
import { useAppFonts } from '@/hooks/useAppFonts';

const preview: Preview = {
  decorators: [
    // The app's fonts and background, so components look the same as on a real screen.
    function AppLook(Story) {
      const isReady = useAppFonts();
      return <View style={styles.screen}>{isReady && <Story />}</View>;
    },
  ],
};

const styles = StyleSheet.create({
  screen: { flex: 1, padding: spacing.page, backgroundColor: colors.background },
});

export default preview;
