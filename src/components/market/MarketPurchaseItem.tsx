import { Thumbnail, cx } from '@/components';
import { MARKET_MESSAGES } from '@/constants/market';
import type { MarketPurchase } from '@/types/market/types';

interface IMarketPurchaseItemProps {
  purchase: MarketPurchase;
  eager?: boolean;
}

function formatPurchaseDate(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${month}.${day}`;
}

export default function MarketPurchaseItem({ purchase, eager = false }: IMarketPurchaseItemProps) {
  const isFulfilled = purchase.status === 'FULFILLED';

  return (
    <article className="flex flex-col gap-2 [font-feature-settings:'ss10']">
      <time
        dateTime={purchase.purchasedAt}
        className="text-caption-2 text-label-assistive font-medium tracking-[0.0408px]"
      >
        {formatPurchaseDate(purchase.purchasedAt)}
      </time>

      <div className="flex items-center gap-3">
        <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-lg">
          <Thumbnail
            src={purchase.productImageUrl}
            alt={purchase.productName}
            loading={eager ? 'eager' : undefined}
            width="100%"
            height="100%"
            className="aspect-auto rounded-lg"
          />
          <span className="bg-fill-alternative pointer-events-none absolute inset-0" />
        </div>

        <div className="flex min-w-0 flex-1 flex-col justify-center gap-2">
          <p className="text-body-1-normal text-label-normal truncate tracking-[-0.352px]">
            {purchase.productName}
          </p>
          {purchase.purchaseMessage && (
            <p className="text-label-2 text-label-alternative truncate tracking-[0.0325px]">
              {purchase.purchaseMessage}
            </p>
          )}
        </div>

        <span
          className={cx(
            'text-label-1-normal shrink-0 rounded-sm px-3 py-2 font-bold tracking-[0.028px] whitespace-nowrap',
            isFulfilled
              ? 'bg-lavender-grey-900 text-static-white'
              : 'bg-interaction-disabled text-label-disabled',
          )}
        >
          {MARKET_MESSAGES.purchases.status[purchase.status]}
        </span>
      </div>
    </article>
  );
}
