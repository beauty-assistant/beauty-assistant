import { signUpSchema } from '@beauty/shared';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useSignUp } from '@/queries';
import { getErrorStatus, getErrorText, getServerMessage } from '@/utils/apiErrors';

/** An empty input is `''`, while the api expects a missing email to be left out. */
const formSchema = signUpSchema.omit({ photo: true }).extend({
  email: z
    .literal('')
    .transform(() => undefined)
    .or(signUpSchema.shape.email),
});

/** State and submit of the sign-up form. After success the root layout opens the app itself. */
export function useSignUpForm() {
  const { mutate, isPending, error } = useSignUp();
  const { control, handleSubmit, setError } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: { firstName: '', lastName: '', telephone: '', email: '', password: '' },
  });

  const isTaken = getErrorStatus(error) === 409;

  return {
    control,
    isPending,
    // "Already taken" is shown under the field it is about.
    formError: error && !isTaken ? getErrorText(error) : undefined,
    submit: handleSubmit((values) =>
      mutate(values, {
        onError: (signUpError) => {
          if (getErrorStatus(signUpError) !== 409) {
            return;
          }
          const isEmail = getServerMessage(signUpError).includes('email');
          setError(
            isEmail ? 'email' : 'telephone',
            {
              type: 'server',
              message: isEmail ? 'Цей email уже зайнятий' : 'Акаунт із цим номером уже є',
            },
            { shouldFocus: true },
          );
        },
      }),
    ),
  };
}
