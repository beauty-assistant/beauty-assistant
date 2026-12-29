import { Commissioner_300Light } from '@expo-google-fonts/commissioner/300Light';
import { Commissioner_400Regular } from '@expo-google-fonts/commissioner/400Regular';
import { Commissioner_500Medium } from '@expo-google-fonts/commissioner/500Medium';
import { Commissioner_600SemiBold } from '@expo-google-fonts/commissioner/600SemiBold';
import { useFonts } from 'expo-font';

/** Loads the fonts named in `constants/theme.ts`. True when texts can be shown. */
export function useAppFonts(): boolean {
  const [isLoaded, error] = useFonts({
    Commissioner_300Light,
    Commissioner_400Regular,
    Commissioner_500Medium,
    Commissioner_600SemiBold,
  });
  // If a font fails to load, the system one is better than an endless splash screen.
  return isLoaded || !!error;
}
