'use client';

import { useRouter } from 'next/navigation';
import { Suspense } from 'react';
import {
  Button,
  Empty,
  MarketDetailSkeleton,
  MarketGuardianMessage,
  MarketHeader,
  MarketProductInfo,
  MarketProductThumbnail,
  snackbar,
} from '@/components';
import { MARKET_MESSAGES, ROUTES } from '@/constants';
import { useMarketItemId } from '@/hook/useMarketItemId';
import { parseMarketError, useGetProductDetail } from '@/service/market';
import { useGetPointBalance } from '@/service/point';
import { useOverlayStore } from '@/store/useOverlayStore';

function ChildMarketDetailContent() {
  const router = useRouter();
  const itemId = useMarketItemId();

  const { data: pointBalance } = useGetPointBalance();
  const { data: item, isPending, isError, error, refetch } = useGetProductDetail(itemId);
  const { openOverlay } = useOverlayStore();

  function goToList() {
    router.push(ROUTES.child.market);
  }

  function handleSelectClick() {
    if (!item) return;

    if (pointBalance !== undefined && pointBalance.balance < item.price) {
      snackbar(MARKET_MESSAGES.toast.insufficientPoints, {
        message: false,
        position: 'bottom-center',
      });
      return;
    }

    openOverlay({
      type: 'purchase-sheet',
      itemId: item.itemId,
      title: item.name,
      points: item.price,
      onSuccess: () =>
        openOverlay({
          type: 'purchase-complete',
          thumbnailSrc: item.imageUrl,
          thumbnailAlt: item.name,
          onAction: goToList,
        }),
    });
  }

  if (itemId === null) {
    return (
      <div className="flex flex-1 flex-col">
        <MarketHeader onBack={goToList} />
        <div className="flex flex-1 items-center justify-center">
          <Empty
            title={MARKET_MESSAGES.empty.invalidItemTitle}
            description={MARKET_MESSAGES.empty.invalidItemDescription}
            actionLabel={MARKET_MESSAGES.empty.backToMarketAction}
            onAction={goToList}
          />
        </div>
      </div>
    );
  }

  if (isPending) {
    return (
      <div className="flex flex-1 flex-col gap-5">
        <MarketHeader onBack={goToList} />
        <MarketDetailSkeleton />
      </div>
    );
  }

  if (isError || !item) {
    const { status, message } = parseMarketError(error);
    const isNotFound = status === 404;
    return (
      <div className="flex flex-1 flex-col">
        <MarketHeader onBack={goToList} />
        <div role="alert" className="flex flex-1 items-center justify-center">
          <Empty
            title={
              isNotFound
                ? MARKET_MESSAGES.empty.notFoundTitle
                : MARKET_MESSAGES.empty.detailErrorTitle
            }
            description={message}
            actionLabel={
              isNotFound
                ? MARKET_MESSAGES.empty.backToMarketAction
                : MARKET_MESSAGES.empty.retryAction
            }
            onAction={isNotFound ? goToList : () => void refetch()}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-common-0 relative flex min-h-0 flex-1 flex-col">
      <MarketHeader title={item.name} onBack={goToList} />

      <div className="-mx-5 min-h-0 flex-1 overflow-y-auto px-5 pt-3">
        <MarketProductThumbnail imageUrl={item.imageUrl} name={item.name} />
        <MarketProductInfo name={item.name} price={item.price} />
        <MarketGuardianMessage message={item.purchaseMessage} />
      </div>

      <div className="from-static-white -mx-5 shrink-0 bg-gradient-to-t from-80% to-transparent px-5 pt-10 pb-[calc(20px+env(safe-area-inset-bottom,0px))]">
        <Button
          size="large"
          variant="neutral"
          appearance="filled"
          width="100%"
          className="enabled:bg-lavender-grey-900!"
          onClick={handleSelectClick}
        >
          선택하기
        </Button>
      </div>
    </div>
  );
}

export default function ChildMarketDetailPage() {
  return (
    <Suspense fallback={<p className="py-8">{MARKET_MESSAGES.loading.item}</p>}>
      <ChildMarketDetailContent />
    </Suspense>
  );
}
