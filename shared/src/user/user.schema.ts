import { z } from 'zod';
import { workingDaySchema } from './working-hours.schema.js';

/** The signed-in user's own profile, as the api returns it. Never contains the password hash. */
export const userSchema = z.object({
  id: z.string(),
  /** Public link id: the master's page is `/<slug>`. */
  slug: z.string(),
  firstName: z.string(),
  lastName: z.string(),
  telephone: z.string(),
  email: z.string().nullable(),
  photo: z.string().nullable(),
  specialization: z.string().nullable(),
  bio: z.string().nullable(),
  /** `YYYY-MM` */
  practiceStartedAt: z.string().nullable(),
  city: z.string().nullable(),
  address: z.string().nullable(),
  /** Without the leading `@`. */
  instagram: z.string().nullable(),
  /** Without the leading `@`. */
  telegram: z.string().nullable(),
  /** IANA time zone, e.g. `Europe/Kyiv`. Working hours are in this zone. */
  timezone: z.string(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
});

export type User = z.infer<typeof userSchema>;

/** What anyone can see on a master's public page (GET /masters/:slug). No phone or email. */
export const publicUserSchema = userSchema
  .pick({
    slug: true,
    firstName: true,
    lastName: true,
    photo: true,
    specialization: true,
    bio: true,
    practiceStartedAt: true,
    city: true,
    address: true,
    instagram: true,
    telegram: true,
    timezone: true,
  })
  .extend({ workingHours: z.array(workingDaySchema) });

export type PublicUser = z.infer<typeof publicUserSchema>;
