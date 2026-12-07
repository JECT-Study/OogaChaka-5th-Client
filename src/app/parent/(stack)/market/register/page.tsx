'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { MarketProductForm } from '@/components';
import { MARKET_MESSAGES, ROUTES } from '@/constants';
import { useCreateProduct } from '@/service/market/useCreateProduct';
import { useOverlayStore } from '@/store/useOverlayStore';
import type { MarketProductFormValues } from '@/types/market/types';

export default function RegisterMarketItemPage() {
  const router = useRouter();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const openOverlay = useOverlayStore((state) => state.openOverlay);

  const createProduct = useCreateProduct({
    onSuccess: () => router.replace(ROUTES.parent.market),
    onMaxItemsExceeded: () =>
      openOverlay({
        type: 'confirm-dialog',
        title: MARKET_MESSAGES.limitModal.title,
        description: MARKET_MESSAGES.limitModal.description,
        secondaryLabel: MARKET_MESSAGES.limitModal.secondaryLabel,
        primaryLabel: MARKET_MESSAGES.limitModal.primaryLabel,
        onSecondary: () => router.replace(ROUTES.parent.market),
        onPrimary: () => router.replace(ROUTES.parent.market),
      }),
    onError: (message) => setSubmitError(message),
  });

  function handleSubmit(values: MarketProductFormValues) {
    if (!values.imageFile) {
      setSubmitError(MARKET_MESSAGES.validation.imageRequired);
      return;
    }

    setSubmitError(null);
    createProduct.mutate({
      request: {
        name: values.name,
        price: values.price,
        purchaseMessage: values.purchaseMessage,
      },
      image: values.imageFile,
    });
  }

  return (
    <MarketProductForm
      mode="create"
      isSubmitting={createProduct.isPending}
      submitError={submitError}
      onClearSubmitError={() => setSubmitError(null)}
      onBack={() => router.back()}
      onSubmit={handleSubmit}
    />
  );
}
