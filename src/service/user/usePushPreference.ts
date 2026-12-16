import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { snackbar } from '@/components';
import { USER_ERROR_MESSAGES } from '@/constants/onboarding';
import { fetchApi, type ApiEnvelope } from '@/service/api';
import { parseProblemError } from '@/service/problemError';
import type { PushPreference } from '@/types/user/types';
import { userKeys } from './userKeys';

const PATH = '/api/v1/users/me/push-preference';

/** 내 전체 푸시 수신 설정 (기본값 true) */
export function useGetPushPreference(enabled = true) {
  return useQuery({
    queryKey: userKeys.pushPreference,
    queryFn: async () => {
      const response = await fetchApi<ApiEnvelope<PushPreference>>(PATH, { method: 'GET' });
      return response.data.data;
    },
    enabled,
  });
}

/** 토글 즉시 반영하고, 실패하면 이전 값으로 되돌린다. */
export function useUpdatePushPreference() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (enabled: boolean) => {
      const response = await fetchApi<ApiEnvelope<PushPreference>>(PATH, {
        method: 'PUT',
        data: { enabled },
      });
      return response.data.data;
    },
    onMutate: async (enabled) => {
      await queryClient.cancelQueries({ queryKey: userKeys.pushPreference });
      const previous = queryClient.getQueryData<PushPreference>(userKeys.pushPreference);
      queryClient.setQueryData<PushPreference>(userKeys.pushPreference, { enabled });
      return { previous };
    },
    onError: (error, _enabled, context) => {
      if (context?.previous) {
        queryClient.setQueryData(userKeys.pushPreference, context.previous);
      }
      const { message } = parseProblemError(error, USER_ERROR_MESSAGES);
      snackbar(message, { message: false, position: 'bottom-center' });
    },
    onSuccess: (preference) => {
      queryClient.setQueryData(userKeys.pushPreference, preference);
    },
  });
}
