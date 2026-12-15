'use client';

import dayjs from 'dayjs';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import {
  DatePicker,
  Dropdown,
  Empty,
  FloatButton,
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
  ROUTES,
} from '@/constants';
import { useMissionFilterStore } from '@/store/useMissionFilterStore';
import type { ParentHomeMissionFilter } from '@/types/mission/types';

export default function ParentHomePage() {
  const router = useRouter();
  const [today] = useState(() => dayjs());
  const {
    selectedDate,
    setSelectedDate,
    homeMissionFilter: missionFilter,
    setHomeMissionFilter: setMissionFilter,
  } = useMissionFilterStore();

  const isTodaySelected = selectedDate.isSame(today, 'day');
  const isPastDate = selectedDate.isBefore(today, 'day');
  // TODO: 실제 날짜별 미션 조회 API 연동 시 서버 응답 기반으로 교체
  const hasPastMissions = isPastDate && selectedDate.isSame(today.subtract(1, 'day'), 'day');

  const hasDateMissions = isTodaySelected ? MOCK_TODAY_STATS.totalCount > 0 : hasPastMissions;
  const hasIncomingRequests = isTodaySelected || hasPastMissions;
  const pendingReviewCount = isTodaySelected ? 2 : 0;

  const displayFilter: ParentHomeMissionFilter = missionFilter;

  function handleDateChange(date: dayjs.Dayjs) {
    setSelectedDate(date);
    if (date.isBefore(today, 'day') && date.isSame(today.subtract(1, 'day'), 'day')) {
      setMissionFilter('ENDED');
    } else {
      setMissionFilter('ALL');
    }
  }

  const filteredMissions = useMemo(() => {
    if (!hasDateMissions) {
      return [];
    }
    if (isPastDate) {
      if (missionFilter === 'ACTIVE') {
        return [];
      }
      const dateLabel = selectedDate.format('MM.DD');
      return MOCK_PARENT_HOME_MISSIONS.filter((mission) => mission.status === 'ENDED').map(
        (mission) => ({ ...mission, badge: dateLabel }),
      );
    }
    if (missionFilter === 'ALL') {
      return MOCK_PARENT_HOME_MISSIONS.filter((mission) => mission.status === 'ACTIVE');
    }
    return MOCK_PARENT_HOME_MISSIONS.filter((mission) => mission.status === missionFilter);
  }, [hasDateMissions, isPastDate, missionFilter, selectedDate]);

  const showFloatingButton = isTodaySelected && hasDateMissions && missionFilter !== 'ENDED';

  function handleCreateFirstMission() {
    router.push(ROUTES.parent.missionRegister);
  }

  return (
    <div className={`bg-common-0 flex flex-1 flex-col ${showFloatingButton ? 'pb-24' : 'pb-8'}`}>
      <div className="bg-static-white pt-safe sticky top-0 z-20 -mx-5 px-5 pt-5 pb-4">
        <DatePicker type="week" initialDate={selectedDate} onChangeDate={handleDateChange} />
      </div>

      {hasDateMissions ? (
        <TodayMissionSummary stats={MOCK_TODAY_STATS} growth={MOCK_CHILD_GROWTH} />
      ) : (
        <div className="-mx-5">
          <Empty
            title={PARENT_HOME_MESSAGES.emptyTitle}
            description={PARENT_HOME_MESSAGES.emptyDescription}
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
            value={displayFilter}
            onChange={(value) => setMissionFilter(value as ParentHomeMissionFilter)}
            icon={<Image src="/figma/mission-filter-chevron.svg" width={24} height={24} alt="" />}
          />
        </div>

        {isTodaySelected && missionFilter !== 'ENDED' && (
          <HomeReviewBanner reviewCount={pendingReviewCount} />
        )}

        {filteredMissions.length === 0 ? (
          <div className="-mx-5">
            <Empty
              title={PARENT_HOME_MESSAGES.emptyTitle}
              description={PARENT_HOME_MESSAGES.emptyDescription}
              actionLabel={PARENT_HOME_MESSAGES.createFirstMissionAction}
              onAction={handleCreateFirstMission}
            />
          </div>
        ) : (
          <ul className="flex flex-col gap-4">
            {filteredMissions.map((mission) => (
              <li key={mission.missionId}>
                <HomeMissionSummaryCard
                  mission={mission}
                  onSelectDetail={(item) =>
                    router.push(ROUTES.parent.missionDetail(item.missionId))
                  }
                />
              </li>
            ))}
          </ul>
        )}
      </section>

      {showFloatingButton && (
        <FloatButton
          icon={<Image src="/figma/floating-plus.svg" width={24} height={24} alt="" />}
          label="미션 등록"
          onClick={handleCreateFirstMission}
          className="fixed right-5 bottom-[calc(95px+env(safe-area-inset-bottom,0px))] z-10"
        />
      )}
    </div>
  );
}
