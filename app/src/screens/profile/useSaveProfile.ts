import { type UpdateProfileDto, updateProfileSchema } from '@beauty/shared';
import { useUpdateProfile } from '@/queries';
import { getErrorStatus } from '@/utils/apiErrors';
import { getFieldErrors } from './fieldErrors';
import { InvalidFields } from './useSectionEdit';

/** What the inputs hold: an empty string clears the field. */
export type ProfileDraft = { [Field in keyof UpdateProfileDto]?: string };

/** Checks and saves the fields of one section. */
export function useSaveProfile() {
  const { mutateAsync } = useUpdateProfile();

  return async (values: ProfileDraft) => {
    const parsed = updateProfileSchema.safeParse(values);
    if (!parsed.success) {
      throw new InvalidFields(getFieldErrors(parsed.error));
    }
    try {
      await mutateAsync(parsed.data);
    } catch (error) {
      if (getErrorStatus(error) === 409) {
        throw new InvalidFields({ email: 'Цей email уже зайнятий' });
      }
      throw error;
    }
  };
}
