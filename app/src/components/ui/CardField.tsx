import type { ReactNode } from 'react';
import { StyleSheet, TextInput, type TextInputProps, View } from 'react-native';
import { colors, fonts } from '@/constants/theme';
import { AppText } from './AppText';

export interface CardFieldProps extends Omit<TextInputProps, 'style'> {
  label: string;
  /** The label is still read by screen readers. */
  hideLabel?: boolean;
  error?: string;
  /** For the dark card. */
  dark?: boolean;
  /** Fixed text before the value, e.g. `@`. */
  prefix?: string;
  /** Under the input, e.g. a character counter. */
  footer?: ReactNode;
}

/** Input on a card: a grey box, unlike the white `TextField` on the screen background. */
export function CardField({
  label,
  hideLabel = false,
  error,
  dark = false,
  prefix,
  multiline,
  footer,
  ...inputProps
}: CardFieldProps) {
  return (
    <View style={styles.container}>
      {!hideLabel && (
        <AppText variant="bodySmall" color="textSecondary">
          {label}
        </AppText>
      )}
      <View style={[styles.box, dark && styles.darkBox, multiline && styles.multilineBox]}>
        {prefix && <AppText color={dark ? 'onPrimaryMuted' : 'textSecondary'}>{prefix}</AppText>}
        <TextInput
          {...inputProps}
          accessibilityLabel={error ? `${label}. ${error}` : label}
          multiline={multiline}
          placeholderTextColor={dark ? colors.onPrimaryMuted : colors.placeholder}
          selectionColor={dark ? colors.accent : colors.primary}
          style={[styles.input, dark && styles.darkInput, multiline && styles.multilineInput]}
        />
      </View>
      {error && (
        <AppText
          variant="bodySmall"
          color={dark ? 'errorOnPrimary' : 'error'}
          accessibilityLiveRegion="polite"
        >
          {error}
        </AppText>
      )}
      {footer}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexShrink: 1, alignSelf: 'stretch', gap: 4 },
  box: {
    height: 40,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: colors.background,
  },
  darkBox: { backgroundColor: colors.primaryOverlay },
  multilineBox: { height: 'auto', minHeight: 44, paddingVertical: 12 },
  input: {
    flex: 1,
    minWidth: 0,
    alignSelf: 'stretch',
    padding: 0,
    fontFamily: fonts.medium,
    fontSize: 14,
    includeFontPadding: false,
    color: colors.text,
    // Browsers draw their own focus outline, the design has none.
    outlineWidth: 0,
  },
  darkInput: { color: colors.onPrimary },
  // Five lines. Phones grow the input with the text, browsers scroll it.
  multilineInput: {
    minHeight: 100,
    fontFamily: fonts.regular,
    lineHeight: 20,
    textAlignVertical: 'top',
  },
});
