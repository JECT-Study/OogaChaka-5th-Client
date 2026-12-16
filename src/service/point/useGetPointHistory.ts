import { useQuery } from '@tanstack/react-query';
import { fetchApi, type ApiEnvelope } from '@/service/api';
import type { PointHistoryPage, PointHistoryParams } from '@/types/point/types';
import { pointKeys } from './pointKeys';

export function useGetPointHistory(params: PointHistoryParams = {}) {
  const { page = 0, size = 20, type = 'ALL', from, to } = params;

  return useQuery({
    queryKey: pointKeys.history({ page, size, type, from, to }),
    queryFn: async () => {
      const response = await fetchApi<ApiEnvelope<PointHistoryPage>>('/api/v1/points/me/history', {
        method: 'GET',
        params: {
          page,
          size,
          type,
          ...(from ? { from } : {}),
          ...(to ? { to } : {}),
        },
      });
      return response.data.data;
    },
  });
}
