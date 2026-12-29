/**
 * Design tokens from the "Pure Editorial Beauty" spec in Figma.
 * Components take every color, size and font from here, never hardcode them.
 */
export const colors = {
  /** Screen background. */
  background: '#F3F4F1',
  /** Cards and inputs on top of the background. */
  surface: '#FFFFFF',
  /** Round buttons over a photo. */
  surfaceOverlay: 'rgba(255, 255, 255, 0.9)',
  /** Main buttons and accents. */
  primary: '#1E201D',
  primaryPressed: '#2E312F',
  onPrimary: '#FFFFFF',
  /** Sage accent: badges, highlights. */
  accent: '#D5E2DF',
  onAccent: '#273331',
  text: '#191C1B',
  textSecondary: '#5D5F5D',
  placeholder: 'rgba(93, 95, 93, 0.6)',
  outline: '#E2E3E0',
  error: '#BA1A1A',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  section: 40,
  /** Left and right padding of every screen. */
  page: 20,
} as const;

export const radius = {
  sm: 8,
  md: 16,
  lg: 24,
  xl: 28,
  full: 9999,
} as const;

/** Every weight is a separate font family: React Native can't pick a weight inside a custom font. */
export const fonts = {
  light: 'Commissioner_300Light',
  regular: 'Commissioner_400Regular',
  medium: 'Commissioner_500Medium',
  semiBold: 'Commissioner_600SemiBold',
} as const;

export const typography = {
  headline: { fontFamily: fonts.light, fontSize: 24, lineHeight: 30, letterSpacing: -0.2 },
  title: { fontFamily: fonts.semiBold, fontSize: 18, lineHeight: 24 },
  bodyLarge: { fontFamily: fonts.regular, fontSize: 16, lineHeight: 24 },
  body: { fontFamily: fonts.regular, fontSize: 14, lineHeight: 20 },
  bodySmall: { fontFamily: fonts.regular, fontSize: 12, lineHeight: 16 },
  label: { fontFamily: fonts.medium, fontSize: 14, lineHeight: 18 },
  labelSmall: { fontFamily: fonts.medium, fontSize: 12, lineHeight: 16, letterSpacing: 0.2 },
} as const;

export const shadows = {
  sm: { boxShadow: '0px 1px 2px rgba(0, 0, 0, 0.05)' },
  sheet: { boxShadow: '0px -8px 30px rgba(25, 28, 27, 0.06)' },
} as const;
