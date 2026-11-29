import { useQuery } from '@tanstack/react-query';
import { fetchApi } from '@/service/api';
import type { MarketPurchasesPage, MarketPurchasesParams } from '@/types/market/types';
import { marketKeys } from './marketKeys';

// TODO: 구매 목록 조회 API 명세 확정 시 엔드포인트·응답 형태 확인
export function useGetPurchases(params: MarketPurchasesParams = {}) {
  const { page = 0, size = 20 } = params;

  return useQuery({
    queryKey: marketKeys.purchases({ page, size }),
    queryFn: async () => {
      const response = await fetchApi<{ data: MarketPurchasesPage }>('/api/v1/market/purchases', {
        method: 'GET',
        headers: { Accept: 'application/json' },
        params: { page, size },
      });
      return response.data.data;
    },
  });
}
