import { useQuery } from '@tanstack/react-query';
import { fetchApi, type ApiEnvelope } from '@/service/api';
import type {
  MissionListParams,
  MissionResponse,
  MissionSummaryResponse,
} from '@/types/mission/types';
import { missionKeys } from './missionKeys';

export function useGetMissions(params: MissionListParams, enabled = true) {
  const { date, statuses } = params;

  return useQuery({
    queryKey: missionKeys.list({ date, statuses }),
    queryFn: async () => {
      const response = await fetchApi<ApiEnvelope<MissionResponse[]>>('/api/v1/missions', {
        method: 'GET',
        params: {
          date,
          ...(statuses && statuses.length > 0 ? { statuses } : {}),
        },
      });
      return response.data.data;
    },
    enabled: enabled && Boolean(date),
  });
}

export function useGetMissionSummary(date: string, enabled = true) {
  return useQuery({
    queryKey: missionKeys.summary(date),
    queryFn: async () => {
      const response = await fetchApi<ApiEnvelope<MissionSummaryResponse>>(
        '/api/v1/missions/summary',
        {
          method: 'GET',
          params: { date },
        },
      );
      return response.data.data;
    },
    enabled: enabled && Boolean(date),
  });
}
