import { useMutation } from '@tanstack/react-query';
import { snackbar } from '@/components';
import { USER_ERROR_MESSAGES } from '@/constants/onboarding';
import { fetchApi } from '@/service/api';
import type { ApiEnvelope } from '@/service/auth/types';
import { parseProblemError } from '@/service/problemError';
import { toUploadImage } from '@/lib/toUploadImage';
import { useSessionStore } from '@/store/sessionStore';
import type { MyProfile, UpdateMyProfileInput } from '@/types/user/types';

interface IUseUpdateMyProfileOptions {
  onSuccess?: (profile: MyProfile) => void;
}

async function toBody({ nickname, image }: UpdateMyProfileInput) {
  const request = { nickname: nickname.trim() };
  if (!image) return request;
  const body = new FormData();
  body.append('request', new Blob([JSON.stringify(request)], { type: 'application/json' }));
  body.append('file', await toUploadImage(image));
  return body;
}

export function useUpdateMyProfile(options?: IUseUpdateMyProfileOptions) {
  const setNickname = useSessionStore((state) => state.setNickname);

  return useMutation({
    mutationFn: async (input: UpdateMyProfileInput) => {
      const response = await fetchApi<ApiEnvelope<MyProfile>>('/api/v1/users/me', {
        method: 'PATCH',
        data: await toBody(input),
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
