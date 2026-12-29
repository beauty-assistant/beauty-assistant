import { Image } from 'expo-image';
import { colors } from '@/constants/theme';

const icons = {
  'arrow-left': require('@/assets/icons/arrow-left.svg'),
  award: require('@/assets/icons/award.svg'),
  calendar: require('@/assets/icons/calendar.svg'),
  'camera-plus': require('@/assets/icons/camera-plus.svg'),
  check: require('@/assets/icons/check.svg'),
  'chevron-down': require('@/assets/icons/chevron-down.svg'),
  clock: require('@/assets/icons/clock.svg'),
  close: require('@/assets/icons/close.svg'),
  copy: require('@/assets/icons/copy.svg'),
  eye: require('@/assets/icons/eye.svg'),
  'eye-off': require('@/assets/icons/eye-off.svg'),
  globe: require('@/assets/icons/globe.svg'),
  info: require('@/assets/icons/info.svg'),
  instagram: require('@/assets/icons/instagram.svg'),
  link: require('@/assets/icons/link.svg'),
  lock: require('@/assets/icons/lock.svg'),
  mail: require('@/assets/icons/mail.svg'),
  'mail-outline': require('@/assets/icons/mail-outline.svg'),
  'nav-calendar': require('@/assets/icons/nav-calendar.svg'),
  'nav-home': require('@/assets/icons/nav-home.svg'),
  'nav-products': require('@/assets/icons/nav-products.svg'),
  'nav-profile': require('@/assets/icons/nav-profile.svg'),
  'nav-services': require('@/assets/icons/nav-services.svg'),
  pencil: require('@/assets/icons/pencil.svg'),
  phone: require('@/assets/icons/phone.svg'),
  pin: require('@/assets/icons/pin.svg'),
  share: require('@/assets/icons/share.svg'),
  telegram: require('@/assets/icons/telegram.svg'),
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
