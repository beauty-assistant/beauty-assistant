import { useState } from 'react';
import { Pressable } from 'react-native';
import { Icon } from './Icon';
import { TextField, type TextFieldProps } from './TextField';

export type PasswordFieldProps = Omit<TextFieldProps, 'right' | 'icon' | 'secureTextEntry'>;

/** TextField with a button that shows and hides the password. */
export function PasswordField(props: PasswordFieldProps) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <TextField
      autoCapitalize="none"
      autoCorrect={false}
      {...props}
      secureTextEntry={!isVisible}
      right={
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={isVisible ? 'Сховати пароль' : 'Показати пароль'}
          hitSlop={12}
          onPress={() => setIsVisible(!isVisible)}
        >
          <Icon name={isVisible ? 'eye-off' : 'eye'} color="textSecondary" />
        </Pressable>
      }
    />
  );
}
