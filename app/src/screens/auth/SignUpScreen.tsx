import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { FormField } from '@/components/common';
import {
  AppText,
  Button,
  IconButton,
  PasswordField,
  PhoneField,
  ScreenTitle,
  TextField,
} from '@/components/ui';
import { spacing } from '@/constants/theme';
import { showComingSoon } from '@/utils/comingSoon';
import { AuthLayout } from './AuthLayout';
import { useSignUpForm } from './useSignUpForm';

export function SignUpScreen() {
  const router = useRouter();
  const { control, submit, isPending, formError } = useSignUpForm();

  return (
    <AuthLayout
      footer={{
        text: 'Вже маєте акаунт?',
        linkTitle: 'Увійти',
        onPress: () => router.dismissTo('/sign-in'),
      }}
    >
      <View style={styles.titleRow}>
        <ScreenTitle text="Новий" accent="профіль" subtitle="Створіть кабінет у Beauty Assistant" />
        <IconButton
          icon="camera-plus"
          label="Додати фото профілю"
          onPress={() => showComingSoon('Фото профілю')}
        />
      </View>
      <View style={styles.form}>
        <View style={styles.nameRow}>
          <View style={styles.name}>
            <FormField control={control} name="firstName" errorText="Введіть ім’я">
              {(field) => (
                <TextField
                  label="Ім’я"
                  placeholder="Аліна"
                  size="sm"
                  autoComplete="given-name"
                  textContentType="givenName"
                  {...field}
                />
              )}
            </FormField>
          </View>
          <View style={styles.name}>
            <FormField control={control} name="lastName" errorText="Введіть прізвище">
              {(field) => (
                <TextField
                  label="Прізвище"
                  placeholder="Ковальчук"
                  size="sm"
                  autoComplete="family-name"
                  textContentType="familyName"
                  {...field}
                />
              )}
            </FormField>
          </View>
        </View>
        <FormField control={control} name="telephone" errorText="Введіть номер повністю">
          {(field) => <PhoneField label="Номер телефону" size="sm" {...field} />}
        </FormField>
        <FormField control={control} name="email" errorText="Перевірте адресу">
          {(field) => (
            <TextField
              label="Email"
              labelRight="Необов’язково"
              placeholder="alina@beautyassistant.ua"
              icon="mail"
              size="sm"
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="email"
              keyboardType="email-address"
              textContentType="emailAddress"
              {...field}
            />
          )}
        </FormField>
        <FormField
          control={control}
          name="password"
          errorText="Від 8 символів: велика й мала латинські літери та цифра, без пробілів"
        >
          {(field) => (
            <PasswordField
              label="Пароль"
              placeholder="Від 8 символів"
              size="sm"
              autoComplete="new-password"
              textContentType="newPassword"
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
          <Button title="Створити акаунт" size="sm" loading={isPending} onPress={() => submit()} />
        </View>
      </View>
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: -spacing.sm,
  },
  // The sheet's gap is 24, the design has 8 between the title and the form.
  form: { gap: spacing.sm, marginTop: -spacing.md },
  nameRow: { flexDirection: 'row', gap: spacing.sm },
  name: { flex: 1 },
  button: { paddingTop: spacing.xs },
});
