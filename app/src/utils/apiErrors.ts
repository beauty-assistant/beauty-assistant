import { isAxiosError } from 'axios';

const DEFAULT_MESSAGE = 'Щось пішло не так. Спробуйте ще раз.';

/** HTTP status of a failed request, or `undefined` when the server didn't answer. */
export function getErrorStatus(error: unknown): number | undefined {
  return isAxiosError(error) ? error.response?.status : undefined;
}

/** The api's own (English) message: for telling errors apart, not for showing to the user. */
export function getServerMessage(error: unknown): string {
  const data: unknown = isAxiosError(error) ? error.response?.data : undefined;
  const message = (data as { message?: unknown } | undefined)?.message;
  return typeof message === 'string' ? message : '';
}

/** Text for the user. `byStatus` holds the messages specific to one form. */
export function getErrorText(error: unknown, byStatus: Record<number, string> = {}): string {
  if (isAxiosError(error) && !error.response) {
    return 'Немає зв’язку із сервером. Перевірте інтернет.';
  }
  const status = getErrorStatus(error);
  if (status && byStatus[status]) {
    return byStatus[status];
  }
  return status === 429 ? 'Забагато спроб. Зачекайте хвилину.' : DEFAULT_MESSAGE;
}
