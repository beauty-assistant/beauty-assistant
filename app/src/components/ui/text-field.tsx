import { type ReactNode, type Ref, useState } from 'react';
import { Pressable, StyleSheet, TextInput, type TextInputInstance, type TextInputProps, View } from 'react-native';

import { Colors, Fonts, Shadows } from '@/constants/theme';

import { Icon, type IconName } from './icon';
import { Text } from './text';

/** `form` — white inputs of the auth screens, `card` — on a white card, `dark` — on the dark card. */
type Tone = 'form' | 'card' | 'dark';

interface TextFieldProps extends Omit<TextInputProps, 'style'> {
  ref?: Ref<TextInputInstance>;
  label: string;
  /** Small text on the right of the label. */
  hint?: string;
  hideLabel?: boolean;
  error?: string;
  tone?: Tone;
  icon?: IconName;
  /** Fixed text before the value, e.g. `@`. */
  prefix?: string;
  /** Hides the value and adds a button that shows it. */
  password?: boolean;
  footer?: ReactNode;
}

export function TextField({
  label,
  hint,
  hideLabel = false,
  error,
  tone = 'form',
  icon,
  prefix,
  password = false,
  multiline,
  footer,
  ...input
}: TextFieldProps) {
  const [visible, setVisible] = useState(false);
  const dark = tone === 'dark';

  return (
    <View style={styles.field}>
      {!hideLabel && (
        <View style={styles.labelRow}>
          <Text
            size={12}
            weight={tone === 'form' ? 'medium' : 'regular'}
            color={tone === 'form' ? Colors.ink : Colors.muted}>
            {label}
          </Text>
          {hint && (
            <Text size={12} color={Colors.muted} style={styles.hint}>
              {hint}
            </Text>
          )}
        </View>
      )}
      <View
        style={[
          styles.box,
          tone === 'form' ? styles.formBox : styles.cardBox,
          dark && styles.darkBox,
          multiline && styles.multilineBox,
        ]}>
        {icon && <Icon name={icon} size={18} color={Colors.muted} />}
        {prefix && <Text color={dark ? 'rgba(255,255,255,0.6)' : Colors.muted}>{prefix}</Text>}
        <TextInput
          {...input}
          accessibilityLabel={error ? `${label}. ${error}` : label}
          multiline={multiline}
          secureTextEntry={password && !visible}
          placeholderTextColor={dark ? 'rgba(255,255,255,0.4)' : Colors.placeholder}
          selectionColor={dark ? Colors.mint : Colors.dark}
          style={[
            styles.input,
            {
              color: dark ? Colors.white : Colors.ink,
              fontFamily: tone === 'form' || multiline ? Fonts.regular : Fonts.medium,
            },
            multiline && styles.multilineInput,
          ]}
        />
        {password && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={visible ? 'Сховати пароль' : 'Показати пароль'}
            hitSlop={12}
            onPress={() => setVisible((value) => !value)}
            style={{ opacity: visible ? 1 : 0.7 }}>
            <Icon name="eye" size={20} color={visible ? Colors.ink : Colors.muted} />
          </Pressable>
        )}
      </View>
      {error && (
        <Text size={12} color={dark ? Colors.dangerOnDark : Colors.danger} accessibilityLiveRegion="polite">
          {error}
        </Text>
      )}
      {footer}
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: 4, flexShrink: 1, alignSelf: 'stretch' },
  labelRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
  hint: { flexShrink: 1, textAlign: 'right' },
  box: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  formBox: {
    height: 44,
    gap: 10,
    borderRadius: 16,
    paddingHorizontal: 16,
    backgroundColor: Colors.card,
    boxShadow: Shadows.card,
  },
  cardBox: { height: 40, borderRadius: 12, paddingHorizontal: 14, backgroundColor: Colors.input },
  darkBox: { backgroundColor: 'rgba(255,255,255,0.1)' },
  multilineBox: { height: 'auto', minHeight: 44, paddingVertical: 12 },
  input: {
    flex: 1,
    minWidth: 0,
    alignSelf: 'stretch',
    padding: 0,
    fontSize: 14,
    includeFontPadding: false,
    // Browsers draw their own focus outline, the design has none.
    outlineWidth: 0,
  },
  // Five lines. Phones grow the input with the text, browsers scroll it.
  multilineInput: { lineHeight: 20, minHeight: 100, textAlignVertical: 'top' },
});
