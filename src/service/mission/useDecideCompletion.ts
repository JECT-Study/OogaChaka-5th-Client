import { useMutation, useQueryClient } from '@tanstack/react-query';
import { snackbar } from '@/components';
import { fetchApi, type ApiEnvelope } from '@/service/api';
import type { MissionResponse } from '@/types/mission/types';
import { parseMissionError } from './missionError';
import { missionKeys } from './missionKeys';
import type { DecideMissionInput } from './useDecideRegistration';

interface IUseDecideCompletionOptions {
  onSuccess?: (updated: MissionResponse) => void;
  onError?: (message: string) => void;
}

export function useDecideCompletion(options?: IUseDecideCompletionOptions) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ missionId, approved, message }: DecideMissionInput) => {
      const response = await fetchApi<ApiEnvelope<MissionResponse>>(
        `/api/v1/missions/${missionId}/completion-decision`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          data: {
            approved,
            ...(message !== undefined ? { message: message.trim() } : {}),
          },
        },
      );
      return response.data.data;
    },
    onSuccess: (updated) => {
      void queryClient.invalidateQueries({ queryKey: missionKeys.all });
      void queryClient.invalidateQueries({ queryKey: missionKeys.detail(updated.missionId) });
      void queryClient.invalidateQueries({ queryKey: missionKeys.histories(updated.missionId) });
      options?.onSuccess?.(updated);
    },
    onError: (mutationError) => {
      const { message } = parseMissionError(mutationError);
      options?.onError?.(message);
      snackbar(message, { message: false, position: 'bottom-center' });
    },
  });
}
