/** Design tokens from Figma. The design has only a light theme. */
export const Colors = {
  background: '#f3f4f1',
  card: '#ffffff',
  /** Icon circles and quiet buttons on a white card. */
  subtle: '#f9faf7',
  /** Inputs on a white card. */
  input: '#f3f4f1',
  dark: '#1e201d',
  ink: '#191c1b',
  muted: '#5d5f5d',
  placeholder: 'rgba(93,95,93,0.6)',
  mint: '#d5e2df',
  onMint: '#273331',
  off: '#c9ccc8',
  white: '#ffffff',
  /** Buttons and inputs on the dark card. */
  onDark: 'rgba(255,255,255,0.12)',
  onDarkMuted: 'rgba(255,255,255,0.8)',
  danger: '#a63d32',
  dangerOnDark: '#ffb4a8',
} as const;

export const Fonts = {
  light: 'Commissioner_300Light',
  regular: 'Commissioner_400Regular',
  medium: 'Commissioner_500Medium',
  semibold: 'Commissioner_600SemiBold',
} as const;

export const Shadows = {
  card: '0px 1px 2px rgba(0,0,0,0.05)',
  sheet: '0px -8px 30px rgba(25,28,27,0.06)',
  nav: '0px 4px 6px rgba(0,0,0,0.1), 0px 10px 15px rgba(0,0,0,0.1)',
} as const;

/** Side padding of every screen. */
export const ScreenPadding = 20;
/** Keeps the phone layout on tablets and in the browser. */
export const MaxContentWidth = 480;
/** Space the floating navigation takes, without the safe area. */
export const NavBarSpace = 104;
