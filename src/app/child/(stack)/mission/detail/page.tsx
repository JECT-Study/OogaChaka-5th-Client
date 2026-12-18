'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { Empty } from '@/components';
import { InfoCard, StackHeader } from '@/components/child';
import { dDayLabel } from '@/components/child/dueLabel';
import { BottomActionBar } from '@/components/onboarding';
import { CHILD_MISSION_DETAIL_MESSAGES as M, CHILD_MISSION_MESSAGES, ROUTES } from '@/constants';
import { useRequireRole } from '@/hook/useRequireRole';
import { useGetMissionDetail } from '@/service/child';
import type { ChildMissionDetail } from '@/types/child/mission';

function primaryAction(mission: ChildMissionDetail) {
  if (mission.requested) return null;
  if (mission.canVerify && mission.status === 'IN_PROGRESS') {
    return { label: M.verify, href: ROUTES.child.missionVerify(mission.missionId) };
  }
  switch (mission.status) {
    case 'IN_PROGRESS':
      return { label: M.verify, href: ROUTES.child.missionVerify(mission.missionId) };
    case 'PENDING_APPROVAL':
      return { label: M.viewVerification, href: ROUTES.child.missionVerify(mission.missionId) };
    case 'RETRY':
      return { label: M.retry, href: ROUTES.child.missionRetry(mission.missionId) };
    default:
      return { label: M.viewResult, href: ROUTES.child.missionResult(mission.missionId) };
  }
}

function DetailContent() {
  const router = useRouter();
  const allowed = useRequireRole('child');
  const raw = Number(useSearchParams().get('missionId'));
  const missionId = Number.isSafeInteger(raw) && raw > 0 ? raw : null;
  const { data, isError } = useGetMissionDetail(missionId);

  if (!allowed) return null;

  if (missionId === null || (isError && !data)) {
    return (
      <>
        <StackHeader title={M.pageTitle} />
        <div className="-mx-5 flex flex-1 items-center">
          <Empty title={M.notFound} />
        </div>
      </>
    );
  }

  if (!data) return <StackHeader title={M.pageTitle} />;

  const action = primaryAction(data);

  return (
    <div className="flex min-h-0 flex-1 flex-col [font-feature-settings:'ss10']">
      <StackHeader title={M.pageTitle} />
      <div className="-mx-5 flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-5 pt-6 pb-10">
        <div className="flex flex-col items-center gap-3">
          <h2 className="text-title-3 text-label-normal text-center">{data.title}</h2>
          <p className="flex items-center gap-2">
            <span className="bg-primary-subtle text-label-1-reading text-primary-normal rounded-[8px] px-2 py-1">
              {CHILD_MISSION_MESSAGES.pointChip}
            </span>
            <span className="text-headline-1-normal text-label-neutral">
              {CHILD_MISSION_MESSAGES.points(data.points)}
            </span>
          </p>
        </div>

        <section className="bg-lavender-grey-50 flex flex-col gap-2 rounded-[16px] p-4">
          <span className="text-label-1-reading text-space-indigo-600">{dDayLabel(data.dueDate)}</span>
          <h3 className="text-body-1-normal text-label-normal">{data.title}</h3>
          <p className="text-body-1-reading text-label-neutral">{data.description}</p>
          <p className="text-caption-2 text-label-assistive">
            {M.dueTime(data.dueDate.replaceAll('-', '.'))}
          </p>
        </section>

        <InfoCard title={M.criteriaTitle} tone="indigo">
          {M.criteriaDescription}
        </InfoCard>
      </div>

      {action && (
        <BottomActionBar onClick={() => router.push(action.href)}>{action.label}</BottomActionBar>
      )}
    </div>
  );
}

export default function ChildMissionDetailPage() {
  return (
    <Suspense fallback={null}>
      <DetailContent />
    </Suspense>
  );
}
