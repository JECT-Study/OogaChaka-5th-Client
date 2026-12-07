'use client';

import { useRouter } from 'next/navigation';
import { MarketHeader, ParentMarketPurchaseList } from '@/components';
import { MARKET_MESSAGES, ROUTES } from '@/constants';

// G09 보상 신청·지급 목록
export default function ParentMarketPurchasesPage() {
  const router = useRouter();

  return (
    <div className="bg-common-0 flex min-h-0 flex-1 flex-col">
      <MarketHeader
        title={MARKET_MESSAGES.parentPurchases.pageTitle}
        onBack={() => router.push(ROUTES.parent.market)}
      />

      <div className="-mx-5 flex min-h-0 flex-1 flex-col overflow-y-auto px-5 pb-[calc(20px+env(safe-area-inset-bottom,0px))]">
        <ParentMarketPurchaseList />
      </div>
    </div>
  );
}
