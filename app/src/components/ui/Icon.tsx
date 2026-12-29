import { Image } from 'expo-image';
import { colors } from '@/constants/theme';

const icons = {
  'arrow-left': require('@/assets/icons/arrow-left.svg'),
  'camera-plus': require('@/assets/icons/camera-plus.svg'),
  eye: require('@/assets/icons/eye.svg'),
  'eye-off': require('@/assets/icons/eye-off.svg'),
  globe: require('@/assets/icons/globe.svg'),
  mail: require('@/assets/icons/mail.svg'),
} as const;

export type IconName = keyof typeof icons;

export const iconNames = Object.keys(icons) as IconName[];

export interface IconProps {
  name: IconName;
  size?: number;
  color?: keyof typeof colors;
}

/** To add an icon, put its svg into `assets/icons` and list it above. */
export function Icon({ name, size = 20, color = 'text' }: IconProps) {
  return (
    <Image
      source={icons[name]}
      style={{ width: size, height: size }}
      tintColor={colors[color]}
      contentFit="contain"
      accessible={false}
    />
  );
}
