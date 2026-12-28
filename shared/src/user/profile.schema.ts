import { z } from 'zod';
import { emailSchema, nameSchema } from '../common/fields.js';

export const BIO_MAX_LENGTH = 500;

/** Lets a client clear an optional field with either `null` or an empty string. */
const clearable = <T extends z.ZodType>(schema: T) =>
  z.preprocess(
    (value) => (typeof value === 'string' && value.trim() === '' ? null : value),
    schema.nullable(),
  );

const text = (max: number) =>
  z.string().trim().max(max, { message: `Must be at most ${max} characters` });

/** Social handle without the leading `@`. */
const handle = (regex: RegExp, message: string) =>
  z
    .string()
    .trim()
    .transform((value) => value.replace(/^@/, ''))
    .pipe(z.string().regex(regex, { message }));

export const instagramSchema = handle(/^[a-zA-Z0-9._]{1,30}$/, 'Invalid Instagram username');
export const telegramSchema = handle(/^[a-zA-Z0-9_]{5,32}$/, 'Invalid Telegram username');

/** Month precision, `YYYY-MM`. Years of experience are counted from it. */
export const practiceStartedAtSchema = z
  .string()
  .regex(/^(19|20)\d{2}-(0[1-9]|1[0-2])$/, { message: 'Must be in YYYY-MM format' })
  .refine((value) => value <= new Date().toISOString().slice(0, 7), {
    message: 'Must not be in the future',
  });

/**
 * PATCH /user/me. Every field is optional: a profile section sends only its own fields.
 * Strict, so read-only fields (e.g. `telephone`) are rejected instead of silently ignored.
 */
export const updateProfileSchema = z
  .strictObject({
    firstName: nameSchema.optional(),
    lastName: nameSchema.optional(),
    email: clearable(emailSchema).optional(),
    specialization: clearable(text(100)).optional(),
    bio: clearable(text(BIO_MAX_LENGTH)).optional(),
    practiceStartedAt: clearable(practiceStartedAtSchema).optional(),
    city: clearable(text(100)).optional(),
    address: clearable(text(200)).optional(),
    instagram: clearable(instagramSchema).optional(),
    telegram: clearable(telegramSchema).optional(),
  })
  .refine((data) => Object.values(data).some((value) => value !== undefined), {
    message: 'Nothing to update',
  });

export type UpdateProfileInput = z.input<typeof updateProfileSchema>;
export type UpdateProfileDto = z.output<typeof updateProfileSchema>;
