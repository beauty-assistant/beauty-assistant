import {
  authResponseSchema,
  type SignInDto,
  type SignUpDto,
  slugAvailabilitySchema,
  type UpdateProfileDto,
  userSchema,
  type WorkingHours,
  workingHoursSchema,
} from '@beauty/shared';

import { publicRequest, request } from './api-client';

export const api = {
  signIn: (body: SignInDto) =>
    publicRequest('/auth/sign-in', { method: 'POST', body, schema: authResponseSchema }),
  signUp: (body: SignUpDto) =>
    publicRequest('/auth/sign-up', { method: 'POST', body, schema: authResponseSchema }),
  logout: () => request<void>('/auth/logout', { method: 'POST' }),

  me: () => request('/user/me', { schema: userSchema }),
  updateProfile: (body: UpdateProfileDto) =>
    request('/user/me', { method: 'PATCH', body, schema: userSchema }),
  updateSlug: (slug: string) =>
    request('/user/me/slug', { method: 'PATCH', body: { slug }, schema: userSchema }),
  slugAvailability: (slug: string) =>
    request(`/user/slug-availability?slug=${encodeURIComponent(slug)}`, {
      schema: slugAvailabilitySchema,
    }),

  workingHours: () => request('/user/me/working-hours', { schema: workingHoursSchema }),
  updateWorkingHours: (body: WorkingHours) =>
    request('/user/me/working-hours', { method: 'PUT', body, schema: workingHoursSchema }),
};
