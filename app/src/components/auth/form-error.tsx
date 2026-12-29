import { Text } from '@/components/ui/text';
import { Colors } from '@/constants/theme';

/** Error of the whole form, shown above its button. */
export function FormError({ children }: { children?: string }) {
  if (!children) {
    return null;
  }
  return (
    <Text size={12} color={Colors.danger} accessibilityRole="alert">
      {children}
    </Text>
  );
}
