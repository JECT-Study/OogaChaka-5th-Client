'use client';

import dayjs from 'dayjs';
import Image from 'next/image';
import { useMemo, useState } from 'react';
import {
  DatePicker,
  Dropdown,
  Empty,
  HomeMissionRequestBanner,
  HomeMissionSummaryCard,
  HomeReviewBanner,
  TodayMissionSummary,
} from '@/components';
import {
  MOCK_CHILD_GROWTH,
  MOCK_PARENT_HOME_MISSIONS,
  MOCK_TODAY_STATS,
  PARENT_HOME_MESSAGES,
  PARENT_HOME_MISSION_FILTERS,
} from '@/constants';
import { useMissionFilterStore } from '@/store/useMissionFilterStore';
import type { ParentHomeMissionFilter } from '@/types/mission/types';

export default function ParentHomePage() {
  const [today] = useState(() => dayjs());
  const selectedDate = useMissionFilterStore((state) => state.selectedDate);
  const setSelectedDate = useMissionFilterStore((state) => state.setSelectedDate);
  const missionFilter = useMissionFilterStore((state) => state.homeMissionFilter);
  const setMissionFilter = useMissionFilterStore((state) => state.setHomeMissionFilter);

  // 선택한 날짜가 오늘이면 목 데이터를 표시하고, 다른 날짜는 빈 상태(G14)로 확인할 수 있다.
  const isTodaySelected = selectedDate.isSame(today, 'day');

  const hasTodayMissions = isTodaySelected && MOCK_TODAY_STATS.totalCount > 0;
  const hasIncomingRequests = isTodaySelected;
  const pendingReviewCount = isTodaySelected ? 2 : 0;

  const filteredMissions = useMemo(() => {
    if (!isTodaySelected) {
      return [];
    }
    if (missionFilter === 'ALL') {
      return MOCK_PARENT_HOME_MISSIONS.filter((mission) => mission.status === 'ACTIVE');
    }
    return MOCK_PARENT_HOME_MISSIONS.filter((mission) => mission.status === missionFilter);
  }, [isTodaySelected, missionFilter]);

  function handleCreateFirstMission() {
    // TODO: 미션 생성 화면 구현 시 라우팅 연결
  }

  return (
    <div className="bg-common-0 flex flex-1 flex-col pb-8">
      <div className="bg-static-white pt-safe sticky top-0 z-20 -mx-5 px-5 pt-5 pb-4">
        <DatePicker type="week" initialDate={selectedDate} onChangeDate={setSelectedDate} />
      </div>

      {hasTodayMissions ? (
        <TodayMissionSummary stats={MOCK_TODAY_STATS} growth={MOCK_CHILD_GROWTH} />
      ) : (
        <div className="bg-background-normal-alternative -mx-5">
          <Empty
            title={PARENT_HOME_MESSAGES.emptyTitle}
            description={PARENT_HOME_MESSAGES.emptyDescription}
            actionLabel={PARENT_HOME_MESSAGES.createFirstMissionAction}
            onAction={handleCreateFirstMission}
          />
        </div>
      )}

      <div className="mt-7">
        <HomeMissionRequestBanner hasRequests={hasIncomingRequests} />
      </div>

      <section className="mt-7 flex flex-1 flex-col gap-4">
        <div className="flex w-full items-center justify-between gap-4">
          <h2 className="text-heading-2 text-label-normal [font-feature-settings:'ss10'] whitespace-nowrap">
            {PARENT_HOME_MESSAGES.missionSectionTitle}
          </h2>
          <Dropdown
            active
            variant="neutral"
            list={PARENT_HOME_MISSION_FILTERS}
            value={missionFilter}
            onChange={(value) => setMissionFilter(value as ParentHomeMissionFilter)}
            icon={<Image src="/figma/mission-filter-chevron.svg" width={24} height={24} alt="" />}
          />
        </div>

        {missionFilter !== 'ENDED' && <HomeReviewBanner reviewCount={pendingReviewCount} />}

        {filteredMissions.length === 0 ? (
          <div className="bg-background-normal-alternative -mx-5">
            <Empty
              title={PARENT_HOME_MESSAGES.emptyTitle}
              description={PARENT_HOME_MESSAGES.emptyDescription}
              actionLabel={PARENT_HOME_MESSAGES.createFirstMissionAction}
              onAction={handleCreateFirstMission}
            />
          </div>
        ) : (
          <ul className="flex flex-col gap-4">
            {filteredMissions.map((mission, index) => (
              <li key={mission.missionId}>
                <HomeMissionSummaryCard mission={mission} defaultExpanded={index === 0} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
