import { signUpSchema } from '@beauty/shared';
import { useRef, useState } from 'react';
import { StyleSheet, type TextInputInstance, View } from 'react-native';

import { AuthScreen } from '@/components/auth/auth-screen';
import { FormError } from '@/components/auth/form-error';
import { Button } from '@/components/ui/button';
import { TextField } from '@/components/ui/text-field';
import { errorText, type FieldErrors, fieldErrors, isStatus } from '@/lib/errors';
import { normalizePhone } from '@/lib/format';
import { useSession } from '@/session/session';

const EMPTY = { firstName: '', lastName: '', telephone: '', password: '', email: '' };

export default function SignUpScreen() {
  const { signUp } = useSession();
  const lastNameRef = useRef<TextInputInstance>(null);
  const telephoneRef = useRef<TextInputInstance>(null);
  const passwordRef = useRef<TextInputInstance>(null);
  const emailRef = useRef<TextInputInstance>(null);
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string>();
  const [loading, setLoading] = useState(false);

  const field = (name: keyof typeof EMPTY) => ({
    value: values[name],
    error: errors[name],
    onChangeText: (value: string) => {
      setValues((current) => ({ ...current, [name]: value }));
      setErrors((current) => ({ ...current, [name]: undefined }));
    },
  });

  const submit = async () => {
    if (loading) return;
    setFormError(undefined);

    const parsed = signUpSchema.safeParse({
      ...values,
      telephone: normalizePhone(values.telephone),
      email: values.email.trim() || undefined,
    });
    if (!parsed.success) {
      setErrors(fieldErrors(parsed.error));
      return;
    }

    setErrors({});
    setLoading(true);
    try {
      await signUp(parsed.data);
    } catch (error) {
      if (isStatus(error, 409)) {
        // The api names the taken field only in the text of the message.
        setErrors(
          error.message.includes('email')
            ? { email: 'Цей email уже використовується' }
            : { telephone: 'Акаунт із цим номером уже є. Спробуйте увійти.' },
        );
      } else {
        setFormError(errorText(error));
      }
      setLoading(false);
    }
  };

  return (
    <AuthScreen
      title={['Новий', 'профіль']}
      subtitle="Створіть кабінет у Beauty Assistant"
      footer={{ text: 'Вже маєте акаунт?', link: 'Увійти', href: '/sign-in' }}>
      <View style={styles.names}>
        <View style={styles.name}>
          <TextField
            {...field('firstName')}
            label="Ім'я"
            placeholder="Аліна"
            autoComplete="given-name"
            textContentType="givenName"
            returnKeyType="next"
            submitBehavior="submit"
            onSubmitEditing={() => lastNameRef.current?.focus()}
          />
        </View>
        <View style={styles.name}>
          <TextField
            {...field('lastName')}
            ref={lastNameRef}
            label="Прізвище"
            placeholder="Ковальчук"
            autoComplete="family-name"
            textContentType="familyName"
            returnKeyType="next"
            submitBehavior="submit"
            onSubmitEditing={() => telephoneRef.current?.focus()}
          />
        </View>
      </View>
      <TextField
        {...field('telephone')}
        ref={telephoneRef}
        label="Номер телефону"
        placeholder="+38 (067) 123-45-67"
        keyboardType="phone-pad"
        autoComplete="tel"
        textContentType="username"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => passwordRef.current?.focus()}
      />
      <TextField
        {...field('password')}
        ref={passwordRef}
        password
        label="Пароль"
        hint="Від 8 символів: Aa та цифра"
        placeholder="Придумайте пароль"
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="new-password"
        textContentType="newPassword"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => emailRef.current?.focus()}
      />
      <TextField
        {...field('email')}
        ref={emailRef}
        label="Email"
        hint="Необов'язково"
        placeholder="alina@beautyassistant.ua"
        icon="mailForm"
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="email"
        textContentType="emailAddress"
        returnKeyType="go"
        onSubmitEditing={() => void submit()}
      />
      <FormError>{formError}</FormError>
      <Button title="Створити акаунт" onPress={() => void submit()} loading={loading} />
    </AuthScreen>
  );
}

const styles = StyleSheet.create({
  names: { flexDirection: 'row', gap: 8 },
  name: { flex: 1 },
});
