'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { Empty } from '@/components';
import { InfoCard, StackHeader } from '@/components/child';
import Button from '@/components/common/button/Button';
import {
  CHILD_MISSION_DETAIL_MESSAGES,
  CHILD_RESULT_IMAGES,
  CHILD_RESULT_MESSAGES as M,
  ROUTES,
} from '@/constants';
import { useRequireRole } from '@/hook/useRequireRole';
import { useGetMissionDetail } from '@/service/child';

function ResultContent() {
  const router = useRouter();
  const allowed = useRequireRole('child');
  const raw = Number(useSearchParams().get('missionId'));
  const missionId = Number.isSafeInteger(raw) && raw > 0 ? raw : null;
  const { data, isError } = useGetMissionDetail(missionId);

  if (!allowed) return null;

  if (missionId === null || (isError && !data)) {
    return (
      <>
        <StackHeader title={M.rewardPageTitle} />
        <div className="-mx-5 flex flex-1 items-center">
          <Empty title={CHILD_MISSION_DETAIL_MESSAGES.notFound} />
        </div>
      </>
    );
  }
  if (!data) return null;

  const success = data.status === 'SUCCESS';
  const copy = success
    ? {
        page: M.rewardPageTitle,
        headline: M.rewardHeadline,
        image: CHILD_RESULT_IMAGES.reward,
        summary: M.rewardSummary(data.title),
        detail: M.rewardDetail(data.points),
        action: M.rewardAction,
        onAction: () => router.replace(ROUTES.child.missionChat(data.chatRoomId)),
      }
    : {
        page: M.failedPageTitle,
        headline: M.failedHeadline,
        image: CHILD_RESULT_IMAGES.failed,
        summary: M.failedSummary(data.title),
        detail: M.failedDetail,
        action: M.failedAction,
        onAction: () => router.back(),
      };

  return (
    <div className="flex min-h-0 flex-1 flex-col [font-feature-settings:'ss10']">
      <StackHeader title={copy.page} />
      <div className="flex flex-1 flex-col justify-center gap-8 pb-6">
        <h2 className="sr-only">{copy.headline}</h2>
        <div className="-mx-5 h-[326px]">
          {copy.image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={copy.image} alt="" className="h-full w-full object-contain" />
          )}
        </div>
        <InfoCard title={copy.summary}>
          <span className="text-label-assistive">{copy.detail}</span>
        </InfoCard>
      </div>
      <div className="pb-[calc(20px+env(safe-area-inset-bottom,0px))]">
        <Button size="large" width="100%" onClick={copy.onAction}>
          {copy.action}
        </Button>
      </div>
    </div>
  );
}

export default function ChildMissionResultPage() {
  return (
    <Suspense fallback={null}>
      <ResultContent />
    </Suspense>
  );
}
