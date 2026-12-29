import { type AuthResponse, authResponseSchema, type SignInDto, type SignUpDto } from '@beauty/shared';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api, publicApi } from '@/api/client';
import { useSessionStore } from '@/stores/session';
import { queryKeys } from '../keys';

/** Sign-in and sign-up answer the same way: tokens plus the user. */
function useAuthMutation<Body>(url: string) {
  const queryClient = useQueryClient();
  const signIn = useSessionStore((state) => state.signIn);

  return useMutation({
    mutationFn: async (body: Body): Promise<AuthResponse> => {
      const { data } = await publicApi.post(url, body);
      return authResponseSchema.parse(data);
    },
    onSuccess: async (response) => {
      queryClient.setQueryData(queryKeys.user.me, response.user);
      await signIn(response);
    },
  });
}

export const useSignIn = () => useAuthMutation<SignInDto>('/auth/sign-in');

export const useSignUp = () => useAuthMutation<SignUpDto>('/auth/sign-up');

export function useSignOut() {
  const queryClient = useQueryClient();
  const signOut = useSessionStore((state) => state.signOut);

  return useMutation({
    mutationFn: () => api.post('/auth/logout'),
    // Sign out on this phone even when the server can't be reached.
    onSettled: async () => {
      await signOut();
      queryClient.clear();
    },
  });
}
