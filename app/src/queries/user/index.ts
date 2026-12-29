import { userSchema } from '@beauty/shared';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/api/client';
import { queryKeys } from '../keys';

export function useCurrentUser() {
  return useQuery({
    queryKey: queryKeys.user.me,
    queryFn: async () => userSchema.parse((await api.get('/user/me')).data),
  });
}
