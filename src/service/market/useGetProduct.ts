import { useQuery } from '@tanstack/react-query';
import { fetchApi, resolveApiAssetUrl, type ApiEnvelope } from '@/service/api';
import type { MarketItem, MarketItemsPage, MarketItemsParams } from '@/types/market/types';
import { marketKeys } from './marketKeys';

function normalizeMarketItem(item: MarketItem): MarketItem {
  return {
    ...item,
    imageUrl: resolveApiAssetUrl(item.imageUrl),
  };
}

export function useGetProduct(params: MarketItemsParams = {}) {
  const { page = 0, size = 20, isActive = true } = params;

  return useQuery({
    queryKey: marketKeys.list({ page, size, isActive }),
    queryFn: async () => {
      const response = await fetchApi<ApiEnvelope<MarketItemsPage>>('/api/v1/market/items', {
        method: 'GET',
        params: { page, size, isActive },
      });
      const data = response.data.data;
      return {
        ...data,
        items: data.items.map(normalizeMarketItem),
      };
    },
  });
}

export function useGetProductDetail(itemId: number | null) {
  return useQuery({
    queryKey: itemId !== null ? marketKeys.detail(itemId) : ['marketItem', 'invalid'],
    queryFn: async () => {
      const response = await fetchApi<ApiEnvelope<MarketItem>>(`/api/v1/market/items/${itemId}`, {
        method: 'GET',
      });
      return normalizeMarketItem(response.data.data);
    },
    enabled: itemId !== null && Number.isInteger(itemId) && itemId >= 1,
    retry: false,
  });
}
