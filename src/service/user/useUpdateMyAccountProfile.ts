import { useMutation, useQueryClient } from '@tanstack/react-query';
import { snackbar } from '@/components';
import { USER_ERROR_MESSAGES } from '@/constants/onboarding';
import { fetchApi, type ApiEnvelope } from '@/service/api';
import { familyKeys } from '@/service/family/familyKeys';
import { parseProblemError } from '@/service/problemError';
import type { UpdateMyAccountProfileInput, UserProfile } from '@/types/user/types';
import { userKeys } from './userKeys';

function toRequestBody({ nickname, image }: UpdateMyAccountProfileInput) {
  if (!image) return { nickname };

  const body = new FormData();
  body.append('request', new Blob([JSON.stringify({ nickname })], { type: 'application/json' }));
  body.append('file', image);
  return body;
}

/** 설정 화면의 내 프로필(닉네임·이미지) 수정 */
export function useUpdateMyAccountProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: UpdateMyAccountProfileInput) => {
      const response = await fetchApi<ApiEnvelope<UserProfile>>('/api/v1/users/me', {
        method: 'PATCH',
        data: toRequestBody({ ...input, nickname: input.nickname.trim() }),
      });
      return response.data.data;
    },
    onSuccess: (profile) => {
      queryClient.setQueryData(userKeys.me, profile);
      // 가족 구성원 목록에도 닉네임·이미지가 들어 있다.
      void queryClient.invalidateQueries({ queryKey: familyKeys.me });
    },
    onError: (error) => {
      const { message } = parseProblemError(error, USER_ERROR_MESSAGES);
      snackbar(message, { message: false, position: 'bottom-center' });
    },
  });
}
