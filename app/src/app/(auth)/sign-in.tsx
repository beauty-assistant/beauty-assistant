import { signInSchema } from '@beauty/shared';
import { useRef, useState } from 'react';
import type { TextInputInstance } from 'react-native';

import { AuthScreen } from '@/components/auth/auth-screen';
import { FormError } from '@/components/auth/form-error';
import { Button } from '@/components/ui/button';
import { TextField } from '@/components/ui/text-field';
import { errorText, type FieldErrors, fieldErrors, isStatus } from '@/lib/errors';
import { normalizePhone } from '@/lib/format';
import { useSession } from '@/session/session';

export default function SignInScreen() {
  const { signIn } = useSession();
  const passwordRef = useRef<TextInputInstance>(null);
  const [telephone, setTelephone] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string>();
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (loading) return;
    setFormError(undefined);

    const parsed = signInSchema.safeParse({ telephone: normalizePhone(telephone), password });
    if (!parsed.success) {
      const invalid = fieldErrors(parsed.error);
      // Sign-in has no strength rules: the only possible mistake is an empty password.
      setErrors({ ...invalid, password: invalid.password && 'Введіть пароль' });
      return;
    }

    setErrors({});
    setLoading(true);
    try {
      await signIn(parsed.data);
    } catch (error) {
      setFormError(isStatus(error, 401) ? 'Невірний номер телефону або пароль' : errorText(error));
      setLoading(false);
    }
  };

  return (
    <AuthScreen
      title={['З', 'поверненням']}
      subtitle="Увійдіть у кабінет для керування записами та доглядом."
      footer={{ text: 'Ще не маєте акаунта?', link: 'Створити профіль', href: '/sign-up' }}>
      <TextField
        label="Номер телефону"
        placeholder="+38 (067) 123-45-67"
        value={telephone}
        onChangeText={setTelephone}
        error={errors.telephone}
        keyboardType="phone-pad"
        autoComplete="tel"
        textContentType="username"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => passwordRef.current?.focus()}
      />
      <TextField
        ref={passwordRef}
        password
        label="Пароль"
        placeholder="Введіть пароль"
        value={password}
        onChangeText={setPassword}
        error={errors.password}
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="current-password"
        textContentType="password"
        returnKeyType="go"
        onSubmitEditing={() => void submit()}
      />
      <FormError>{formError}</FormError>
      <Button title="Увійти в кабінет" onPress={() => void submit()} loading={loading} />
    </AuthScreen>
  );
}
