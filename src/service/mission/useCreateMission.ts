import { useMutation, useQueryClient } from '@tanstack/react-query';
import { snackbar } from '@/components';
import { MISSION_REGISTER_MESSAGES } from '@/constants';
import { fetchApi, type ApiEnvelope } from '@/service/api';
import type { MissionCreateRequest, MissionResponse } from '@/types/mission/types';
import { parseMissionError } from './missionError';
import { missionKeys } from './missionKeys';

interface IUseCreateMissionOptions {
  onSuccess?: (created: MissionResponse) => void;
  onError?: (message: string) => void;
}

export function useCreateMission(options?: IUseCreateMissionOptions) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (request: MissionCreateRequest) => {
      const response = await fetchApi<ApiEnvelope<MissionResponse>>('/api/v1/missions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        data: {
          title: request.title.trim(),
          content: request.content?.trim() || undefined,
          endDate: request.endDate,
          rewardPoint: request.rewardPoint,
          assignedChildId: request.assignedChildId,
        },
      });
      return response.data.data;
    },
    onSuccess: (created) => {
      void queryClient.invalidateQueries({ queryKey: missionKeys.all });
      snackbar(MISSION_REGISTER_MESSAGES.submitSuccess, {
        message: true,
        position: 'bottom-center',
      });
      options?.onSuccess?.(created);
    },
    onError: (mutationError) => {
      const { message } = parseMissionError(mutationError);
      options?.onError?.(message);
      snackbar(message, { message: false, position: 'bottom-center' });
    },
  });
}
