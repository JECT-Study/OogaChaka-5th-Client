import { useQuery } from '@tanstack/react-query';
import { fetchApi, type ApiEnvelope } from '@/service/api';
import type { MissionRequestsParams, MissionResponse } from '@/types/mission/types';
import { missionKeys } from './missionKeys';

export function useGetRegistrationRequests(params: MissionRequestsParams = {}, enabled = true) {
  const { date, statuses } = params;

  return useQuery({
    queryKey: missionKeys.registrationRequests({ date, statuses }),
    queryFn: async () => {
      const response = await fetchApi<ApiEnvelope<MissionResponse[]>>(
        '/api/v1/missions/registration-requests',
        {
          method: 'GET',
          params: {
            ...(date ? { date } : {}),
            ...(statuses && statuses.length > 0 ? { statuses } : {}),
          },
        },
      );
      return response.data.data;
    },
    enabled,
  });
}

export function useGetCompletionRequests(params: MissionRequestsParams = {}, enabled = true) {
  const { date, statuses } = params;

  return useQuery({
    queryKey: missionKeys.completionRequests({ date, statuses }),
    queryFn: async () => {
      const response = await fetchApi<ApiEnvelope<MissionResponse[]>>(
        '/api/v1/missions/completion-requests',
        {
          method: 'GET',
          params: {
            ...(date ? { date } : {}),
            ...(statuses && statuses.length > 0 ? { statuses } : {}),
          },
        },
      );
      return response.data.data;
    },
    enabled,
  });
}
