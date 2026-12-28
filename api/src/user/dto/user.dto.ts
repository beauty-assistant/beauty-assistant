import type { PublicUser as PublicUserDto, User as UserDto, WorkingDay } from '@beauty/shared';
import { User } from '../user.entity';

export type { PublicUserDto, UserDto };

/** Fields shown both in the user's own profile and on the public page. */
function toProfileFields(user: User) {
  return {
    specialization: user.specialization,
    bio: user.bio,
    // Stored as the first day of the month, exposed as `YYYY-MM`.
    practiceStartedAt: user.practiceStartedAt?.slice(0, 7) ?? null,
    city: user.city,
    address: user.address,
    instagram: user.instagram,
    telegram: user.telegram,
    timezone: user.timezone,
  };
}

/** Maps the entity to the user's own profile from `@beauty/shared`, dropping private columns. */
export function toUserDto(user: User): UserDto {
  return {
    id: user.id,
    slug: user.slug,
    firstName: user.firstName,
    lastName: user.lastName,
    telephone: user.telephone,
    email: user.email,
    photo: user.photo,
    ...toProfileFields(user),
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}

/** What a client sees on the master's public page. */
export function toPublicUserDto(user: User, workingHours: WorkingDay[]): PublicUserDto {
  return {
    slug: user.slug,
    firstName: user.firstName,
    lastName: user.lastName,
    photo: user.photo,
    ...toProfileFields(user),
    workingHours,
  };
}
