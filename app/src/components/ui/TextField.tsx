import { type ReactNode, useState } from 'react';
import { StyleSheet, TextInput, type TextInputProps, View } from 'react-native';
import { colors, fonts, radius, shadows, spacing } from '@/constants/theme';
import { AppText } from './AppText';
import { Icon, type IconName } from './Icon';

export interface TextFieldProps extends Omit<TextInputProps, 'style'> {
  label: string;
  /** Next to the label on the right: a hint or a link. */
  labelRight?: ReactNode;
  /** Icon inside the input, on the left. */
  icon?: IconName;
  /** Inside the input, on the right: e.g. a "show password" button. */
  right?: ReactNode;
  /** Error text under the input. Also paints the border red. */
  error?: string;
  size?: 'md' | 'sm';
}

export function TextField({
  label,
  labelRight,
  icon,
  right,
  error,
  size = 'md',
  onFocus,
  onBlur,
  ...inputProps
}: TextFieldProps) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.labelRow}>
        <AppText variant="labelSmall">{label}</AppText>
        {typeof labelRight === 'string' ? (
          <AppText variant="bodySmall" color="textSecondary">
            {labelRight}
          </AppText>
        ) : (
          labelRight
        )}
      </View>

      <View
        style={[
          styles.field,
          size === 'sm' && styles.fieldSmall,
          isFocused && styles.fieldFocused,
          !!error && styles.fieldError,
        ]}
      >
        {icon && <Icon name={icon} size={18} color="textSecondary" />}
        <TextInput
          accessibilityLabel={label}
          placeholderTextColor={colors.placeholder}
          selectionColor={colors.primary}
          {...inputProps}
          onFocus={(event) => {
            setIsFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setIsFocused(false);
            onBlur?.(event);
          }}
          style={styles.input}
        />
        {right}
      </View>

      {!!error && (
        <AppText variant="bodySmall" color="error" accessibilityLiveRegion="polite">
          {error}
        </AppText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.xs },
  labelRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  field: {
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    // 15 + the 1px border = 16 from the design.
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: 'transparent',
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    ...shadows.sm,
  },
  fieldSmall: { height: 40 },
  fieldFocused: { borderColor: colors.primary },
  fieldError: { borderColor: colors.error },
  input: {
    flex: 1,
    height: '100%',
    padding: 0,
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.text,
  },
});
