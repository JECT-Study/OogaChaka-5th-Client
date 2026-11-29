import { useQuery } from '@tanstack/react-query';
import { fetchApi } from '@/service/api';
import type { MarketOrdersPage, MarketOrdersParams } from '@/types/market/types';
import { marketKeys } from './marketKeys';

/** 보상 상품 구매 내역. 부모는 가족 자녀 전체, 자녀는 본인 구매만 서버가 범위를 제한한다. */
export function useGetOrders(params: MarketOrdersParams = {}) {
  const { page = 0, size = 20, status } = params;

  return useQuery({
    queryKey: marketKeys.orders({ page, size, status }),
    queryFn: async () => {
      const response = await fetchApi<{ data: MarketOrdersPage }>('/api/v1/market/orders', {
        method: 'GET',
        headers: { Accept: 'application/json' },
        params: { page, size, ...(status ? { status } : {}) },
      });
      return response.data.data;
    },
  });
}
