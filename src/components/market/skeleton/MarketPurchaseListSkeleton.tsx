import { MARKET_MESSAGES } from '@/constants/market';

export default function MarketPurchaseListSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label={MARKET_MESSAGES.purchases.loadingAriaLabel}
      className="flex flex-col gap-6 py-3"
    >
      {Array.from({ length: 4 }, (_, index) => (
        <div key={index} className="flex flex-col gap-2">
          <div className="bg-neutral-10 h-4 w-10 animate-pulse rounded" />
          <div className="flex items-center gap-3">
            <div className="bg-neutral-10 h-16 w-24 shrink-0 animate-pulse rounded-lg" />
            <div className="flex flex-1 flex-col gap-2">
              <div className="bg-neutral-10 h-5 w-2/3 animate-pulse rounded" />
              <div className="bg-neutral-10 h-4 w-1/3 animate-pulse rounded" />
            </div>
            <div className="bg-neutral-10 h-9 w-18 shrink-0 animate-pulse rounded-sm" />
          </div>
        </div>
      ))}
    </div>
  );
}
