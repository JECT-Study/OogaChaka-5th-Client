import { useMutation } from '@tanstack/react-query';
import { snackbar } from '@/components';
import { USER_ERROR_MESSAGES } from '@/constants/onboarding';
import { fetchApi } from '@/service/api';
import { toMultipart } from '@/service/multipart';
import { parseProblemError } from '@/service/problemError';
import { useSessionStore } from '@/store/sessionStore';
import type { MyProfile, UpdateMyProfileInput } from '@/types/user/types';

interface IUseUpdateMyProfileOptions {
  onSuccess?: (profile: MyProfile) => void;
}

export function useUpdateMyProfile(options?: IUseUpdateMyProfileOptions) {
  const setNickname = useSessionStore((state) => state.setNickname);

  return useMutation({
    mutationFn: async ({ request, image }: UpdateMyProfileInput) => {
      const response = await fetchApi<{ data: MyProfile }>('/api/v1/users/me/profile', {
        method: 'PUT',
        data: toMultipart({ ...request, nickname: request.nickname.trim() }, image),
      });
      return response.data.data;
    },
    onSuccess: (profile) => {
      setNickname(profile.nickname);
      options?.onSuccess?.(profile);
    },
    onError: (error) => {
      const { message } = parseProblemError(error, USER_ERROR_MESSAGES);
      snackbar(message, { message: false, position: 'bottom-center' });
    },
  });
}
