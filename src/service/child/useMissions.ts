import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { fetchApi } from '@/service/api';
import type { ApiEnvelope } from '@/service/auth/types';
import type {
  ChildMissionBoard,
  ChildMissionRequestInput,
  ChildMissionSort,
  ChildVerificationInput,
} from '@/types/child/mission';
import type {
  MissionDetailResponse,
  MissionResponse,
  MissionSummaryResponse,
} from '@/types/mission/types';
import { childKeys } from './childKeys';
import {
  VISIBLE_MISSION_STATUSES,
  toHomeMission,
  toMissionDetail,
  toTodayItem,
} from './childMappers';
import { fetchMissions } from './useGetChildHome';
import { toUploadImage } from '@/lib/toUploadImage';

const BASE = '/api/v1/missions';

export class VerificationEditUnsupportedError extends Error {}

function sortMissions(missions: MissionResponse[], sort: ChildMissionSort) {
  return [...missions].sort((a, b) =>
    sort === 'DUE'
      ? dayjs(a.endDate).valueOf() - dayjs(b.endDate).valueOf() || a.missionId - b.missionId
      : b.missionId - a.missionId,
  );
}

export function useGetMissionBoard(date: string, sort: ChildMissionSort) {
  return useQuery({
    queryKey: childKeys.missions(date, sort),
    queryFn: async (): Promise<ChildMissionBoard> => {
      const [missions, summary] = await Promise.all([
        fetchMissions(date, VISIBLE_MISSION_STATUSES),
        fetchApi<ApiEnvelope<MissionSummaryResponse>>(`${BASE}/summary`, { params: { date } }),
      ]);
      const { total, completed, incomplete } = summary.data.data;
      const ongoing = missions.filter((mission) => mission.status !== 'COMPLETED');

      return {
        today: {
          totalCount: total,
          completedCount: completed,
          incompleteCount: incomplete,
          items: missions.map(toTodayItem),
        },
        missions: sortMissions(ongoing, sort).map(toHomeMission),
      };
    },
    placeholderData: (previous) => previous,
  });
}

export function useGetMissionDetail(missionId: number | null) {
  return useQuery({
    queryKey: childKeys.mission(missionId),
    enabled: missionId !== null,
    queryFn: async () =>
      toMissionDetail(
        (await fetchApi<ApiEnvelope<MissionDetailResponse>>(`${BASE}/${missionId}`)).data.data,
      ),
  });
}

function useInvalidateChild() {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: childKeys.all });
}

export function useRequestMission() {
  const invalidate = useInvalidateChild();
  return useMutation({
    mutationFn: async ({ title, points, dueDate, message }: ChildMissionRequestInput) => {
      const response = await fetchApi<ApiEnvelope<MissionResponse>>(BASE, {
        method: 'POST',
        data: {
          title: title.trim(),
          content: message.trim() || undefined,
          endDate: dueDate,
          rewardPoint: points,
        },
      });
      return { chatRoomId: response.data.data.missionId };
    },
    onSuccess: () => void invalidate(),
  });
}

export function useSubmitVerification(mode: 'create' | 'edit') {
  const invalidate = useInvalidateChild();
  return useMutation({
    mutationFn: async ({ missionId, image, message }: ChildVerificationInput) => {
      if (mode === 'edit' || !image) throw new VerificationEditUnsupportedError();
      const body = new FormData();
      body.append(
        'request',
        new Blob([JSON.stringify({ message: message.trim() || null })], {
          type: 'application/json',
        }),
      );
      body.append('file', await toUploadImage(image));
      await fetchApi(`${BASE}/${missionId}/completion-requests`, { method: 'POST', data: body });
    },
    onSuccess: () => void invalidate(),
  });
}
