import { useQuery } from '@tanstack/react-query';
import { fetchApi } from '@/service/api';
import type { FamilyInvitation } from '@/types/family/types';
import { familyKeys } from './familyKeys';

const POLLING_INTERVAL_MS = 3000;

// 자녀가 코드를 입력할 때까지 PENDING 동안만 상태를 주기적으로 확인한다.
export function useGetInvitation(invitationId: number | null) {
  return useQuery({
    queryKey:
      invitationId !== null ? familyKeys.invitation(invitationId) : ['familyInvitations', 'none'],
    queryFn: async () => {
      const response = await fetchApi<{ data: FamilyInvitation }>(
        `/api/v1/families/invitations/${invitationId}`,
        { method: 'GET' },
      );
      return response.data.data;
    },
    enabled: invitationId !== null,
    retry: false,
    refetchInterval: (query) =>
      query.state.data?.status === 'PENDING' ? POLLING_INTERVAL_MS : false,
    refetchIntervalInBackground: false,
  });
}
