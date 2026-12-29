import {
  slugAvailabilitySchema,
  type UpdateProfileDto,
  userSchema,
  type WorkingHours,
  workingHoursSchema,
} from '@beauty/shared';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '@/api/client';
import { queryKeys } from '../keys';

export function useCurrentUser() {
  return useQuery({
    queryKey: queryKeys.user.me,
    queryFn: async () => userSchema.parse((await api.get('/user/me')).data),
  });
}

/** Both changes of the profile answer with the whole updated user. */
function useUserMutation<Body>(url: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (body: Body) => userSchema.parse((await api.patch(url, body)).data),
    onSuccess: (user) => queryClient.setQueryData(queryKeys.user.me, user),
  });
}

export const useUpdateProfile = () => useUserMutation<UpdateProfileDto>('/user/me');

export const useUpdateSlug = () => useUserMutation<{ slug: string }>('/user/me/slug');

/** Whether a public link is free. Asks nothing while `slug` is null. */
export function useSlugAvailability(slug: string | null) {
  return useQuery({
    queryKey: queryKeys.user.slugAvailability(slug ?? ''),
    queryFn: async () => {
      const { data } = await api.get('/user/slug-availability', { params: { slug } });
      return slugAvailabilitySchema.parse(data).available;
    },
    enabled: slug !== null,
    // Someone may take the link at any moment.
    staleTime: 0,
  });
}

export function useWorkingHours() {
  return useQuery({
    queryKey: queryKeys.user.workingHours,
    queryFn: async () => workingHoursSchema.parse((await api.get('/user/me/working-hours')).data),
  });
}

export function useUpdateWorkingHours() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (body: WorkingHours) =>
      workingHoursSchema.parse((await api.put('/user/me/working-hours', body)).data),
    onSuccess: (hours) => {
      queryClient.setQueryData(queryKeys.user.workingHours, hours);
      // The api also moves the profile's "updated" date.
      void queryClient.invalidateQueries({ queryKey: queryKeys.user.me });
    },
  });
}
