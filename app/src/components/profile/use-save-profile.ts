import { type UpdateProfileDto, updateProfileSchema } from '@beauty/shared';

import { api } from '@/lib/api';
import { fieldErrors, isStatus } from '@/lib/errors';
import { useSession } from '@/session/session';

import { InvalidFields } from './use-section-edit';

/** What the inputs hold: an empty string clears the field. */
export type ProfileDraft = { [Field in keyof UpdateProfileDto]?: string };

/** Checks and saves the fields of one section, then updates the user in the session. */
export function useSaveProfile() {
  const { setUser } = useSession();

  return async (values: ProfileDraft) => {
    const parsed = updateProfileSchema.safeParse(values);
    if (!parsed.success) {
      throw new InvalidFields(fieldErrors(parsed.error));
    }
    try {
      setUser(await api.updateProfile(parsed.data));
    } catch (error) {
      if (isStatus(error, 409)) {
        throw new InvalidFields({ email: 'Цей email уже використовується' });
      }
      throw error;
    }
  };
}
