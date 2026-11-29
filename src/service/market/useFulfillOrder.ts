import { useMutation, useQueryClient } from '@tanstack/react-query';
import { snackbar } from '@/components';
import { MARKET_MESSAGES } from '@/constants/market';
import { fetchApi } from '@/service/api';
import type { MarketOrderFulfillment } from '@/types/market/types';
import { parseMarketError } from './marketError';
import { marketKeys } from './marketKeys';

/** 부모가 실제 보상을 준 뒤 주문을 지급 완료로 기록한다. 이미 지급된 주문은 서버가 200으로 기존 결과를 돌려준다. */
export function useFulfillOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (orderId: number) => {
      const response = await fetchApi<{ data: MarketOrderFulfillment }>(
        `/api/v1/market/orders/${orderId}/fulfill`,
        { method: 'POST', headers: { Accept: 'application/json' } },
      );
      return response.data.data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: marketKeys.ordersAll });
      snackbar(MARKET_MESSAGES.parentPurchases.fulfillSuccess, {
        message: false,
        position: 'bottom-center',
      });
    },
    onError: (error) => {
      const { message } = parseMarketError(error);
      void queryClient.invalidateQueries({ queryKey: marketKeys.ordersAll });
      snackbar(message, { message: false, position: 'bottom-center' });
    },
  });
}
