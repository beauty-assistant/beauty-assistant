import { signInSchema } from '@beauty/shared';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useSignIn } from '@/queries';
import { getErrorText } from '@/utils/apiErrors';

/** State and submit of the sign-in form. After success the root layout opens the app itself. */
export function useSignInForm() {
  const { mutate, isPending, error } = useSignIn();
  const { control, handleSubmit } = useForm({
    resolver: zodResolver(signInSchema),
    defaultValues: { telephone: '', password: '' },
  });

  return {
    control,
    isPending,
    formError: error ? getErrorText(error, { 401: 'Неправильний номер або пароль' }) : undefined,
    submit: handleSubmit((values) => mutate(values)),
  };
}
