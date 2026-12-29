import { Text, type TextProps } from 'react-native';
import { colors, typography } from '@/constants/theme';

export interface AppTextProps extends TextProps {
  variant?: keyof typeof typography;
  color?: keyof typeof colors;
}

/** Every text in the app: the right font, size and color from the theme. */
export function AppText({ variant = 'body', color = 'text', style, ...props }: AppTextProps) {
  return <Text style={[typography[variant], { color: colors[color] }, style]} {...props} />;
}
