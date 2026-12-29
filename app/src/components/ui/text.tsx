import { Text as RNText, type TextProps as RNTextProps } from 'react-native';

import { Colors, Fonts } from '@/constants/theme';

const LINE_HEIGHTS = { 12: 16, 14: 20, 15: 20, 20: 26, 24: 30 } as const;

export interface TextProps extends RNTextProps {
  size?: keyof typeof LINE_HEIGHTS;
  weight?: keyof typeof Fonts;
  color?: string;
}

export function Text({ size = 14, weight = 'regular', color = Colors.ink, style, ...props }: TextProps) {
  return (
    <RNText
      {...props}
      style={[{ fontFamily: Fonts[weight], fontSize: size, lineHeight: LINE_HEIGHTS[size], color }, style]}
    />
  );
}
