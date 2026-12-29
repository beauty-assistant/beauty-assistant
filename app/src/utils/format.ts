import type { WorkingDay } from '@beauty/shared';

export const MONTHS = [
  'Січень',
  'Лютий',
  'Березень',
  'Квітень',
  'Травень',
  'Червень',
  'Липень',
  'Серпень',
  'Вересень',
  'Жовтень',
  'Листопад',
  'Грудень',
];
const MONTHS_GENITIVE = [
  'січня',
  'лютого',
  'березня',
  'квітня',
  'травня',
  'червня',
  'липня',
  'серпня',
  'вересня',
  'жовтня',
  'листопада',
  'грудня',
];
/** Index 0 is Monday. */
export const WEEKDAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд'];

/** Ukrainian plural: 1 рік, 2 роки, 5 років, 21 рік. */
function plural(count: number, one: string, few: string, many: string): string {
  const tens = count % 100;
  const units = count % 10;
  if (units === 1 && tens !== 11) return `${count} ${one}`;
  if (units >= 2 && units <= 4 && (tens < 12 || tens > 14)) return `${count} ${few}`;
  return `${count} ${many}`;
}

/** Time since `YYYY-MM`: full years, or months during the first year. */
export function formatExperience(startedAt: string, now = new Date()): string {
  const [year, month] = startedAt.split('-').map(Number);
  const months = (now.getFullYear() - year) * 12 + now.getMonth() + 1 - month;
  if (months < 1) return 'менше місяця';
  return months < 12
    ? plural(months, 'місяць', 'місяці', 'місяців')
    : plural(Math.floor(months / 12), 'рік', 'роки', 'років');
}

/** `2021-03` → `березня 2021` */
export function formatMonthYear(value: string): string {
  const [year, month] = value.split('-').map(Number);
  return `${MONTHS_GENITIVE[month - 1]} ${year}`;
}

/** `2 грудня`, with the year when it is not the current one. */
export function formatDayMonth(date: Date, now = new Date()): string {
  const text = `${date.getDate()} ${MONTHS_GENITIVE[date.getMonth()]}`;
  return date.getFullYear() === now.getFullYear() ? text : `${text} ${date.getFullYear()}`;
}

interface HoursRow {
  days: string;
  hours: string;
}

/** Joins neighbouring days with equal hours: `Пн – Пт 08:00 – 20:00`, `Сб 10:00 – 16:00`. */
export function groupWorkingDays(days: readonly WorkingDay[]): HoursRow[] {
  const groups: { from: number; to: number; hours: string }[] = [];
  for (const day of days) {
    if (!day.isWorking) continue;
    const hours = `${day.startTime} – ${day.endTime}`;
    const last = groups.at(-1);
    if (last && last.hours === hours && last.to === day.dayOfWeek - 1) {
      last.to = day.dayOfWeek;
    } else {
      groups.push({ from: day.dayOfWeek, to: day.dayOfWeek, hours });
    }
  }
  return groups.map(({ from, to, hours }) => ({
    days:
      from === 1 && to === 7
        ? 'Щодня'
        : from === to
          ? WEEKDAYS[from - 1]
          : `${WEEKDAYS[from - 1]} – ${WEEKDAYS[to - 1]}`,
    hours,
  }));
}
