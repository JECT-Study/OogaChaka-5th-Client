import { useQuery } from '@tanstack/react-query';
import { fetchApi, type ApiEnvelope } from '@/service/api';
import type { FamilyResponse } from '@/types/family/types';
import { familyKeys } from './familyKeys';

export function useGetMyFamily(enabled = true) {
  return useQuery({
    queryKey: familyKeys.me,
    queryFn: async () => {
      const response = await fetchApi<ApiEnvelope<FamilyResponse>>('/api/v1/families/me', {
        method: 'GET',
      });
      return response.data.data;
    },
    enabled,
    staleTime: 60_000,
  });
}
