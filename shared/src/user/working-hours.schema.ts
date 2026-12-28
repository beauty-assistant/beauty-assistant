import { z } from 'zod';

/** ISO weekday: 1 = Monday … 7 = Sunday. */
export const dayOfWeekSchema = z.number().int().min(1).max(7);

/** Local time of the master, 24h `HH:MM`. */
export const timeSchema = z
  .string()
  .regex(/^([01]\d|2[0-3]):[0-5]\d$/, { message: 'Time must be in HH:MM format' });

/** A day off keeps its times, so switching the day back on restores them. */
export const workingDaySchema = z
  .object({
    dayOfWeek: dayOfWeekSchema,
    isWorking: z.boolean(),
    startTime: timeSchema,
    endTime: timeSchema,
  })
  // `HH:MM` strings sort the same way as the times they stand for.
  .refine((day) => day.startTime < day.endTime, {
    message: 'End time must be after start time',
    path: ['endTime'],
  });

export type WorkingDay = z.infer<typeof workingDaySchema>;

/** Body of PUT /user/me/working-hours and response of both GET and PUT: the whole week. */
export const workingHoursSchema = z.object({
  days: z
    .array(workingDaySchema)
    .length(7, { message: 'All 7 days are required' })
    .refine((days) => new Set(days.map((day) => day.dayOfWeek)).size === days.length, {
      message: 'Each day must appear once',
    }),
});

export type WorkingHours = z.infer<typeof workingHoursSchema>;

export const DEFAULT_WORKING_DAYS: readonly WorkingDay[] = [1, 2, 3, 4, 5, 6, 7].map(
  (dayOfWeek) => ({ dayOfWeek, isWorking: true, startTime: '08:00', endTime: '20:00' }),
);
