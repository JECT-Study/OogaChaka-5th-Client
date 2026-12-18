import { useQuery } from '@tanstack/react-query';
import { fetchApi } from '@/service/api';
import type { ApiEnvelope } from '@/service/auth/types';
import type { ChildHome, ChildMissionFilter } from '@/types/child/types';
import type { MissionResponse, MissionStatus } from '@/types/mission/types';
import { childKeys } from './childKeys';
import {
  ACTIVE_MISSION_STATUSES,
  VISIBLE_MISSION_STATUSES,
  today,
  toGrowth,
  toHomeMission,
} from './childMappers';
import { fetchChildCharacter } from './useCharacter';

export { childKeys };

export async function fetchMissions(date: string, statuses: MissionStatus[]) {
  const response = await fetchApi<ApiEnvelope<MissionResponse[]>>('/api/v1/missions', {
    params: { date, statuses },
    paramsSerializer: { indexes: null },
  });
  return response.data.data;
}

export function useGetChildHome(filter: ChildMissionFilter) {
  return useQuery({
    queryKey: childKeys.home(filter),
    queryFn: async (): Promise<ChildHome> => {
      const [character, missions] = await Promise.all([
        fetchChildCharacter(),
        fetchMissions(today(), VISIBLE_MISSION_STATUSES).catch((): MissionResponse[] => []),
      ]);
      const mapped = missions.map(toHomeMission);
      const active = mapped.filter((mission) =>
        ['IN_PROGRESS', 'RETRY', 'PENDING_APPROVAL'].includes(mission.status),
      );
      const shown =
        filter === 'ACTIVE'
          ? active
          : filter === 'ENDED'
            ? mapped.filter((mission) => mission.status === 'SUCCESS' || mission.status === 'FAILED')
            : mapped;

      return {
        growth: toGrowth(character),
        today: {
          totalCount: active.length,
          inProgressCount: active.filter((mission) => mission.status === 'IN_PROGRESS').length,
          retryCount: active.filter((mission) => mission.status === 'RETRY').length,
          pendingApprovalCount: active.filter((mission) => mission.status === 'PENDING_APPROVAL')
            .length,
        },
        missions: shown,
      };
    },
    placeholderData: (previous) => previous,
  });
}

export { ACTIVE_MISSION_STATUSES };
