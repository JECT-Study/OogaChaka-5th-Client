import { useMutation, useQueryClient } from '@tanstack/react-query';
import { snackbar } from '@/components';
import { fetchApi, type ApiEnvelope } from '@/service/api';
import type { MissionDecisionRequest, MissionResponse } from '@/types/mission/types';
import { parseMissionError } from './missionError';
import { missionKeys } from './missionKeys';

export interface DecideMissionInput extends MissionDecisionRequest {
  missionId: number;
}

interface IUseDecideRegistrationOptions {
  onSuccess?: (updated: MissionResponse) => void;
  onError?: (message: string) => void;
}

export function useDecideRegistration(options?: IUseDecideRegistrationOptions) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ missionId, approved, message }: DecideMissionInput) => {
      const response = await fetchApi<ApiEnvelope<MissionResponse>>(
        `/api/v1/missions/${missionId}/registration-decision`,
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
