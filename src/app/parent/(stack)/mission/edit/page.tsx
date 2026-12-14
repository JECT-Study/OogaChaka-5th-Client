'use client';

import dayjs from 'dayjs';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import ParentMissionForm from '@/components/mission/ParentMissionForm';
import { MOCK_PARENT_HOME_MISSIONS, ROUTES } from '@/constants';

function ParentMissionEditContent() {
  const searchParams = useSearchParams();
  const parsedId = Number(searchParams.get('missionId'));
  const missionId = Number.isInteger(parsedId) && parsedId > 0 ? parsedId : 1;

  const mission =
    MOCK_PARENT_HOME_MISSIONS.find((item) => item.missionId === missionId) ??
    MOCK_PARENT_HOME_MISSIONS[0];

  return (
    <ParentMissionForm
      key={missionId}
      mode="edit"
      initialValues={{
        title: mission.title,
        points: '400',
        dueDate: dayjs(),
        message: mission.description,
      }}
      redirectTo={ROUTES.parent.missionDetail(missionId)}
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
