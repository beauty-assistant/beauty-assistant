import { ApiError, NetworkError } from './api-client';

/** Text for the user. The api answers in English, so its messages are not shown as they are. */
export function errorText(error: unknown): string {
  if (error instanceof NetworkError) {
    return "Немає зв'язку із сервером. Перевірте інтернет і спробуйте ще раз.";
  }
  if (error instanceof ApiError && error.status === 429) {
    return 'Забагато спроб. Зачекайте хвилину і спробуйте ще раз.';
  }
  return 'Щось пішло не так. Спробуйте ще раз.';
}

export const isStatus = (error: unknown, status: number): error is ApiError =>
  error instanceof ApiError && error.status === status;

const FIELD_MESSAGES: Record<string, string> = {
  firstName: "Вкажіть ім'я, до 64 символів",
  lastName: 'Вкажіть прізвище, до 64 символів',
  telephone: 'Вкажіть номер повністю, наприклад +380 67 123 45 67',
  password: 'Від 8 символів: велика й мала латинські літери та цифра, без пробілів',
  email: 'Перевірте адресу email',
  specialization: 'До 100 символів',
  bio: 'До 500 символів',
  practiceStartedAt: 'Дата не може бути в майбутньому',
  city: 'До 100 символів',
  address: 'До 200 символів',
  instagram: 'Латиниця, цифри, крапка та _, до 30 символів',
  telegram: 'Латиниця, цифри та _, від 5 до 32 символів',
};

export type FieldErrors = Record<string, string | undefined>;

/** One message per field: it describes the whole rule, not just the part that failed. */
export function fieldErrors(error: { issues: { path: PropertyKey[] }[] }): FieldErrors {
  const result: FieldErrors = {};
  for (const { path } of error.issues) {
    const field = String(path[0]);
    result[field] = FIELD_MESSAGES[field] ?? 'Перевірте це поле';
  }
  return result;
}
