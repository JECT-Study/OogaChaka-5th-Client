'use client';

import { Fragment } from 'react';
import { Empty, MarketPurchaseItem, MarketPurchaseListSkeleton, MissionTitle } from '@/components';
import { MARKET_MESSAGES } from '@/constants';
import { parseMarketError, useFulfillOrder, useGetOrders } from '@/service/market';

export default function ParentMarketPurchaseList() {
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
    <>
      <section className="flex flex-col gap-2 pt-5 pb-4">
        <MissionTitle title={copy.sectionTitle} />
        <p className="text-label-1-normal text-label-alternative [font-feature-settings:'ss10'] font-medium tracking-[0.028px]">
          {copy.description}
        </p>
      </section>

      {renderPurchases()}
    </>
  );
}
