import { useMutation, useQueryClient } from '@tanstack/react-query';
import { snackbar } from '@/components';
import { fetchApi, resolveApiAssetUrl, type ApiEnvelope } from '@/service/api';
import { pointKeys } from '@/service/point';
import type { MarketPurchase, PurchaseMarketItemInput } from '@/types/market/types';
import type { PointBalance } from '@/types/point/types';
import { parseMarketError } from './marketError';
import { marketKeys } from './marketKeys';

interface IUsePurchaseProductOptions {
  onSuccess?: (purchase: MarketPurchase) => void;
}

export function usePurchaseProduct(options?: IUsePurchaseProductOptions) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      itemId,
      expectedPrice,
      idempotencyKey = crypto.randomUUID(),
    }: PurchaseMarketItemInput) => {
      const response = await fetchApi<ApiEnvelope<MarketPurchase>>(
        `/api/v1/market/items/${itemId}/purchases`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Idempotency-Key': idempotencyKey,
          },
          data: { expectedPrice },
        },
      );
      const purchase = response.data.data;
      return {
        ...purchase,
        productImageUrl: resolveApiAssetUrl(purchase.productImageUrl),
      };
    },
    onSuccess: (purchase) => {
      queryClient.setQueryData<PointBalance>(pointKeys.balance, {
        balance: purchase.remainingPoints,
      });
      void queryClient.invalidateQueries({ queryKey: pointKeys.all });
      void queryClient.invalidateQueries({ queryKey: marketKeys.all });
      void queryClient.invalidateQueries({ queryKey: marketKeys.ordersAll });
      options?.onSuccess?.(purchase);
    },
    onError: (mutationError, variables) => {
      const { code, message } = parseMarketError(mutationError);
      if (code === 'PRICE_CHANGED' || code === 'ITEM_NOT_FOR_SALE') {
        void queryClient.invalidateQueries({ queryKey: marketKeys.detail(variables.itemId) });
        void queryClient.invalidateQueries({ queryKey: marketKeys.all });
      }
      if (code === 'INSUFFICIENT_POINTS') {
        void queryClient.invalidateQueries({ queryKey: pointKeys.balance });
      }
      snackbar(message, { message: false, position: 'bottom-center' });
    },
  });
}
