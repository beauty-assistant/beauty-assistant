import { Alert } from 'react-native';

/** For buttons from the design whose feature doesn't exist yet. */
export function showComingSoon(feature: string): void {
  Alert.alert('Скоро буде', `${feature} з’явиться в одному з наступних оновлень.`);
}
