import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { fetchApi } from '@/service/api';
import { toMultipart } from '@/service/multipart';
import type {
  ChildMissionBoard,
  ChildMissionDetail,
  ChildMissionRequestInput,
  ChildMissionSort,
  ChildVerificationInput,
} from '@/types/child/mission';
import { childKeys } from './useGetChildHome';

const BASE = '/api/v1/children/me/missions';

export function useGetMissionBoard(date: string, sort: ChildMissionSort) {
  return useQuery({
    queryKey: [...childKeys.all, 'missions', date, sort] as const,
    queryFn: async () =>
      (await fetchApi<{ data: ChildMissionBoard }>(BASE, { params: { date, sort } })).data.data,
    placeholderData: (previous) => previous,
  });
}

export function useGetMissionDetail(missionId: number | null) {
  return useQuery({
    queryKey: [...childKeys.all, 'mission', missionId] as const,
    enabled: missionId !== null,
    queryFn: async () =>
      (await fetchApi<{ data: ChildMissionDetail }>(`${BASE}/${missionId}`)).data.data,
  });
}

function useInvalidateChild() {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: childKeys.all });
}

export function useRequestMission() {
  const invalidate = useInvalidateChild();
  return useMutation({
    mutationFn: async (input: ChildMissionRequestInput) =>
      (
        await fetchApi<{ data: { chatRoomId: number } }>('/api/v1/children/me/mission-requests', {
          method: 'POST',
          data: input,
        })
      ).data.data,
    onSuccess: () => void invalidate(),
  });
}

export function useSubmitVerification(mode: 'create' | 'edit') {
  const invalidate = useInvalidateChild();
  return useMutation({
    mutationFn: async ({ missionId, image, message }: ChildVerificationInput) => {
      await fetchApi(`${BASE}/${missionId}/verification`, {
        method: mode === 'create' ? 'POST' : 'PUT',
        data: toMultipart({ message: message.trim() }, image ?? undefined),
      });
    },
    onSuccess: () => void invalidate(),
  });
}
