'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { Empty } from '@/components';
import { InfoCard, StackHeader } from '@/components/child';
import { dDayLabel } from '@/components/child/dueLabel';
import { BottomActionBar } from '@/components/onboarding';
import { CHILD_MISSION_DETAIL_MESSAGES, CHILD_RESULT_MESSAGES as M, ROUTES } from '@/constants';
import { useRequireRole } from '@/hook/useRequireRole';
import { useGetMissionDetail } from '@/service/child';

function RetryContent() {
  const router = useRouter();
  const allowed = useRequireRole('child');
  const raw = Number(useSearchParams().get('missionId'));
  const missionId = Number.isSafeInteger(raw) && raw > 0 ? raw : null;
  const { data, isError } = useGetMissionDetail(missionId);

  if (!allowed) return null;

  return (
    <div className="flex min-h-0 flex-1 flex-col [font-feature-settings:'ss10']">
      <StackHeader title={M.retryPageTitle} />
      {missionId === null || (isError && !data) ? (
        <div className="-mx-5 flex flex-1 items-center">
          <Empty title={CHILD_MISSION_DETAIL_MESSAGES.notFound} />
        </div>
      ) : (
        data && (
          <>
            <div className="flex flex-1 flex-col gap-4 pt-5">
              <section className="flex flex-col gap-2">
                <h2 className="text-headline-1-normal text-label-normal">{M.retryHeadline}</h2>
                <p className="text-label-1-reading text-label-neutral">{M.retryDescription}</p>
              </section>
              <InfoCard title={M.retryMissionLabel}>
                <span className="text-label-assistive">
                  {M.retryMissionValue(data.points, dDayLabel(data.dueDate))}
                </span>
              </InfoCard>
              <InfoCard title={M.retryReasonLabel}>
                <span className="text-label-assistive">{data.retryReason}</span>
              </InfoCard>
            </div>
            <BottomActionBar onClick={() => router.push(ROUTES.child.missionVerify(data.missionId))}>
              {M.retryAction}
            </BottomActionBar>
          </>
        )
      )}
    </div>
  );
}

export default function ChildMissionRetryPage() {
  return (
    <Suspense fallback={null}>
      <RetryContent />
    </Suspense>
  );
}
