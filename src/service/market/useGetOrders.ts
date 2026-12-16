import { useQuery } from '@tanstack/react-query';
import { fetchApi, resolveApiAssetUrl, type ApiEnvelope } from '@/service/api';
import type { MarketOrdersPage, MarketOrdersParams } from '@/types/market/types';
import { marketKeys } from './marketKeys';

export function useGetOrders(params: MarketOrdersParams = {}) {
  const { page = 0, size = 20, status } = params;

  return useQuery({
    queryKey: marketKeys.orders({ page, size, status }),
    queryFn: async () => {
      const response = await fetchApi<ApiEnvelope<MarketOrdersPage>>('/api/v1/market/orders', {
        method: 'GET',
        params: { page, size, ...(status ? { status } : {}) },
      });
      const data = response.data.data;
      return {
        ...data,
        items: data.items.map((order) => ({
          ...order,
          productImageUrl: resolveApiAssetUrl(order.productImageUrl),
        })),
      };
    },
  });
}
