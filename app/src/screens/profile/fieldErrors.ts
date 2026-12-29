import type { UpdateProfileDto } from '@beauty/shared';

/** The schema messages are English and shared with the api, so the app brings its own texts. */
const MESSAGES: Record<keyof UpdateProfileDto, string> = {
  firstName: 'Вкажіть ім’я, до 64 символів',
  lastName: 'Вкажіть прізвище, до 64 символів',
  email: 'Перевірте адресу',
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
export function getFieldErrors(error: { issues: { path: PropertyKey[] }[] }): FieldErrors {
  return Object.fromEntries(
    error.issues.map(({ path }) => {
      const field = String(path[0]);
      return [field, MESSAGES[field as keyof UpdateProfileDto] ?? 'Перевірте це поле'];
    }),
  );
}
