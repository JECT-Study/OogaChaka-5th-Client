import { useQuery } from '@tanstack/react-query';
import { fetchApi, type ApiEnvelope } from '@/service/api';
import type { MissionDetailResponse, MissionHistoryResponse } from '@/types/mission/types';
import { missionKeys } from './missionKeys';

export function useGetMissionDetail(missionId: number | null) {
  return useQuery({
    queryKey: missionId !== null ? missionKeys.detail(missionId) : ['missions', 'detail', 'none'],
    queryFn: async () => {
      const response = await fetchApi<ApiEnvelope<MissionDetailResponse>>(
        `/api/v1/missions/${missionId}`,
        { method: 'GET' },
      );
      return response.data.data;
    },
    enabled: missionId !== null && Number.isInteger(missionId) && missionId >= 1,
    retry: false,
  });
}

export function useGetMissionHistories(missionId: number | null) {
  return useQuery({
    queryKey:
      missionId !== null ? missionKeys.histories(missionId) : ['missions', 'histories', 'none'],
    queryFn: async () => {
      const response = await fetchApi<ApiEnvelope<MissionHistoryResponse[]>>(
        `/api/v1/missions/${missionId}/histories`,
        { method: 'GET' },
      );
      return response.data.data;
    },
    enabled: missionId !== null && Number.isInteger(missionId) && missionId >= 1,
    retry: false,
  });
}
