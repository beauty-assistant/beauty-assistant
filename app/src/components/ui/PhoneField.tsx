import { formatPhone } from '@/utils/phone';
import { TextField, type TextFieldProps } from './TextField';

export type PhoneFieldProps = Omit<TextFieldProps, 'keyboardType' | 'icon'>;

/** TextField that opens the phone keypad and formats the number while typing. */
export function PhoneField({ onChangeText, ...props }: PhoneFieldProps) {
  return (
    <TextField
      placeholder="+38 (067) 123-45-67"
      autoComplete="tel"
      textContentType="telephoneNumber"
      {...props}
      keyboardType="phone-pad"
      onChangeText={(text) => onChangeText?.(formatPhone(text))}
    />
  );
}
