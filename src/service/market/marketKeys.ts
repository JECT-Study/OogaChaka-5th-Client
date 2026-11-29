import type { MarketItemsParams, MarketPurchasesParams } from '@/types/market/types';

export const marketKeys = {
  all: ['marketItems'] as const,
  list: (params: MarketItemsParams = {}) => ['marketItems', params] as const,
  detail: (itemId: number) => ['marketItem', itemId] as const,
  purchasesAll: ['marketPurchases'] as const,
  purchases: (params: MarketPurchasesParams = {}) => ['marketPurchases', params] as const,
};
