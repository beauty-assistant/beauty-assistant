import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { FormField } from '@/components/common';
import {
  AppText,
  Button,
  PasswordField,
  PhoneField,
  ScreenTitle,
  TextLink,
} from '@/components/ui';
import { spacing } from '@/constants/theme';
import { showComingSoon } from '@/utils/comingSoon';
import { AuthLayout } from './AuthLayout';
import { useSignInForm } from './useSignInForm';

export function SignInScreen() {
  const router = useRouter();
  const { control, submit, isPending, formError } = useSignInForm();

  return (
    <AuthLayout
      footer={{
        text: 'Ще не маєте акаунта?',
        linkTitle: 'Створити профіль',
        onPress: () => router.push('/sign-up'),
      }}
    >
      <ScreenTitle
        text="З"
        accent="поверненням"
        subtitle="Увійдіть у кабінет для керування записами та доглядом."
      />
      <View style={styles.form}>
        <FormField control={control} name="telephone" errorText="Введіть номер повністю">
          {(field) => <PhoneField label="Номер телефону" {...field} />}
        </FormField>
        <FormField control={control} name="password" errorText="Введіть пароль">
          {(field) => (
            <PasswordField
              label="Пароль"
              labelRight={
                <TextLink
                  title="Забули пароль?"
                  variant="subtle"
                  onPress={() => showComingSoon('Відновлення пароля')}
                />
              }
              placeholder="Введіть пароль"
              autoComplete="current-password"
              textContentType="password"
              returnKeyType="go"
              onSubmitEditing={() => submit()}
              {...field}
            />
          )}
        </FormField>
        {formError && (
          <AppText variant="bodySmall" color="error" accessibilityLiveRegion="polite">
            {formError}
          </AppText>
        )}
        <View style={styles.button}>
          <Button title="Увійти в кабінет" loading={isPending} onPress={() => submit()} />
        </View>
      </View>
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  // The sheet's gap is 24, the design has 16 between the title and the form.
  form: { gap: spacing.sm, marginTop: -spacing.sm },
  button: { paddingTop: spacing.sm },
});
