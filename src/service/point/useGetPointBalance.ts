import { useQuery } from '@tanstack/react-query';
import { fetchApi, type ApiEnvelope } from '@/service/api';
import type { PointBalance } from '@/types/point/types';
import { pointKeys } from './pointKeys';

export function useGetPointBalance(enabled = true) {
  return useQuery({
    queryKey: pointKeys.balance,
    queryFn: async () => {
      const response = await fetchApi<ApiEnvelope<PointBalance>>('/api/v1/points/me', {
        method: 'GET',
      });
      return response.data.data;
    },
    enabled,
  });
}
