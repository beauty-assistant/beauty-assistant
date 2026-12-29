import { SvgXml } from 'react-native-svg';

import { Colors } from '@/constants/theme';

import { type IconName, icons } from './icons';

export type { IconName };

interface IconProps {
  name: IconName;
  size: number;
  color?: string;
}

export function Icon({ name, size, color = Colors.ink }: IconProps) {
  return <SvgXml xml={icons[name].replaceAll('currentColor', color)} width={size} height={size} />;
}
