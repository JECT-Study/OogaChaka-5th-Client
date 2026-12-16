'use client';

import { Thumbnail, cx } from '@/components';
import { useProtectedImageUrl } from '@/hook/useProtectedImageUrl';
import type { MarketOrder } from '@/types/market/types';

interface IMarketPurchaseItemProps {
  purchase: MarketOrder;
  /** 오른쪽 상태 영역 문구 */
  statusLabel: string;
  /** true면 강조(진한 배경), false면 비활성 스타일 */
  highlighted: boolean;
  /** 넘기면 상태 영역이 버튼이 된다. 없으면 표시 전용 */
  onAction?: () => void;
  actionDisabled?: boolean;
  eager?: boolean;
}

function formatPurchaseDate(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${month}.${day}`;
}

const STATUS_BASE =
  'text-label-1-normal shrink-0 rounded-sm px-3 py-2 font-bold tracking-[0.028px] whitespace-nowrap transition-colors';

export default function MarketPurchaseItem({
  purchase,
  statusLabel,
  highlighted,
  onAction,
  actionDisabled = false,
  eager = false,
}: IMarketPurchaseItemProps) {
  const imageSrc = useProtectedImageUrl(purchase.productImageUrl);
  const statusClassName = cx(
    STATUS_BASE,
    highlighted
      ? 'bg-lavender-grey-900 text-static-white'
      : 'bg-interaction-disabled text-label-disabled',
  );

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
            src={imageSrc}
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

        {onAction ? (
          <button
            type="button"
            disabled={actionDisabled}
            onClick={onAction}
            className={cx(
              statusClassName,
              'enabled:active:bg-lavender-grey-950 disabled:cursor-not-allowed',
            )}
          >
            {statusLabel}
          </button>
        ) : (
          <span className={statusClassName}>{statusLabel}</span>
        )}
      </div>
    </article>
  );
}
