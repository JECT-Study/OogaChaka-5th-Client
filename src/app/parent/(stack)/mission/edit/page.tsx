'use client';

import dayjs from 'dayjs';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { ChevronLeft, Empty, IconButton } from '@/components';
import ParentMissionForm from '@/components/mission/ParentMissionForm';
import { MISSION_EDIT_MESSAGES, ROUTES } from '@/constants';
import { parseMissionError, useGetMissionDetail } from '@/service/mission';

function ParentMissionEditContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const parsedId = Number(searchParams.get('missionId'));
  const missionId = Number.isInteger(parsedId) && parsedId > 0 ? parsedId : null;

  const { data: mission, isPending, isError, error, refetch } = useGetMissionDetail(missionId);

  if (missionId === null) {
    return (
      <div className="bg-common-0 flex min-h-0 flex-1 flex-col">
        <header className="bg-common-0 pt-safe -mx-5 flex min-h-11 shrink-0 items-center px-5">
          <IconButton
            icon={ChevronLeft}
            label="뒤로가기"
            iconSize={16}
            className="-ml-3"
            onClick={() => router.back()}
          />
          <h1 className="text-heading-1 text-label-normal px-2 py-2 [font-feature-settings:'ss10']">
            {MISSION_EDIT_MESSAGES.pageTitle}
          </h1>
        </header>
        <div className="flex flex-1 items-center justify-center">
          <Empty
            title="유효하지 않은 미션이에요."
            description="홈에서 미션을 다시 선택해 주세요."
            actionLabel="홈으로 돌아가기"
            onAction={() => router.replace(ROUTES.parent.home)}
          />
        </div>
      </div>
    );
  }

  if (isPending) {
    return (
      <div className="bg-common-0 text-label-alternative flex min-h-0 flex-1 items-center justify-center text-sm">
        미션 정보를 불러오는 중이에요.
      </div>
    );
  }

  if (isError || !mission) {
    return (
      <div className="bg-common-0 flex min-h-0 flex-1 flex-col">
        <header className="bg-common-0 pt-safe -mx-5 flex min-h-11 shrink-0 items-center px-5">
          <IconButton
            icon={ChevronLeft}
            label="뒤로가기"
            iconSize={16}
            className="-ml-3"
            onClick={() => router.back()}
          />
          <h1 className="text-heading-1 text-label-normal px-2 py-2 [font-feature-settings:'ss10']">
            {MISSION_EDIT_MESSAGES.pageTitle}
          </h1>
        </header>
        <div role="alert" className="flex flex-1 items-center justify-center">
          <Empty
            title="미션을 불러오지 못했어요."
            description={parseMissionError(error).message}
            actionLabel="다시 시도"
            onAction={() => void refetch()}
          />
        </div>
      </div>
    );
  }

  return (
    <ParentMissionForm
      key={mission.missionId}
      mode="edit"
      initialValues={{
        title: mission.title,
        points: String(mission.rewardPoint),
        dueDate: dayjs(mission.endDate),
        message: mission.content ?? '',
      }}
      redirectTo={ROUTES.parent.missionDetail(mission.missionId)}
    />
  );
}

export default function ParentMissionEditPage() {
  return (
    <Suspense
      fallback={
        <div className="bg-common-0 text-label-alternative flex min-h-0 flex-1 items-center justify-center text-sm">
          미션 정보를 불러오는 중이에요.
        </div>
      }
    >
      <ParentMissionEditContent />
    </Suspense>
  );
}
