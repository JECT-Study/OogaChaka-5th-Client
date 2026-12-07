'use client';

import { useRouter } from 'next/navigation';
import { Fragment } from 'react';
import {
  Empty,
  MarketHeader,
  MarketPurchaseItem,
  MarketPurchaseListSkeleton,
  MissionTitle,
} from '@/components';
import { MARKET_MESSAGES, ROUTES } from '@/constants';
import { parseMarketError, useFulfillOrder, useGetOrders } from '@/service/market';

// G09 보상 신청·지급 목록
export default function ParentMarketPurchasesPage() {
  const router = useRouter();
  const { data, isPending, isError, error, refetch } = useGetOrders({ page: 0, size: 20 });
  const fulfillOrder = useFulfillOrder();

  const purchases = data?.items ?? [];
  const copy = MARKET_MESSAGES.parentPurchases;

  function renderPurchases() {
    if (isPending) {
      return <MarketPurchaseListSkeleton />;
    }

    if (isError) {
      const { message } = parseMarketError(error);
      return (
        <div role="alert" className="flex flex-1 items-center justify-center py-8">
          <Empty
            title={MARKET_MESSAGES.purchases.errorTitle}
            description={message}
            actionLabel={MARKET_MESSAGES.empty.retryAction}
            onAction={() => void refetch()}
          />
        </div>
      );
    }

    if (purchases.length === 0) {
      return (
        <div className="flex flex-1 items-center justify-center py-8">
          <Empty title={copy.emptyTitle} description={copy.emptyDescription} />
        </div>
      );
    }

    return (
      <ul className="flex flex-col gap-3 py-3">
        {purchases.map((purchase, index) => {
          const isPendingOrder = purchase.status === 'PENDING';
          const isFulfilling =
            fulfillOrder.isPending && fulfillOrder.variables === purchase.orderId;

          return (
            <Fragment key={purchase.orderId}>
              {index > 0 && (
                <li
                  role="separator"
                  aria-hidden
                  className="bg-line-normal-alternative -mx-5 h-px"
                />
              )}
              <li>
                <MarketPurchaseItem
                  purchase={purchase}
                  statusLabel={copy.status[purchase.status]}
                  highlighted={isPendingOrder}
                  onAction={
                    isPendingOrder ? () => fulfillOrder.mutate(purchase.orderId) : undefined
                  }
                  actionDisabled={isFulfilling}
                  eager={index < 5}
                />
              </li>
            </Fragment>
          );
        })}
      </ul>
    );
  }

  return (
    <div className="bg-common-0 flex min-h-0 flex-1 flex-col">
      <MarketHeader title={copy.pageTitle} onBack={() => router.push(ROUTES.parent.market)} />

      <div className="-mx-5 flex min-h-0 flex-1 flex-col overflow-y-auto px-5 pb-[calc(20px+env(safe-area-inset-bottom,0px))]">
        <section className="flex flex-col gap-2 pt-3 pb-4">
          <MissionTitle title={copy.sectionTitle} />
          <p className="text-label-1-normal text-label-alternative [font-feature-settings:'ss10'] font-medium tracking-[0.028px]">
            {copy.description}
          </p>
        </section>

        {renderPurchases()}
      </div>
    </div>
  );
}
