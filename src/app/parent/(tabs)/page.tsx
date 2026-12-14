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
  PARENT_HOME_MESSAGES,
  PARENT_HOME_MISSION_FILTERS,
  ROUTES,
} from '@/constants';
import { useGetMyFamily } from '@/service/family';
import {
  parseMissionError,
  toParentHomeMissionItem,
  useGetCompletionRequests,
  useGetMissions,
  useGetMissionSummary,
  useGetRegistrationRequests,
} from '@/service/mission';
import { useMissionFilterStore } from '@/store/useMissionFilterStore';
import type { ParentHomeMissionFilter, TodayMissionStats } from '@/types/mission/types';

export default function ParentHomePage() {
  const router = useRouter();
  const [today] = useState(() => dayjs());
  const {
    selectedDate,
    setSelectedDate,
    homeMissionFilter: missionFilter,
    setHomeMissionFilter: setMissionFilter,
  } = useMissionFilterStore();

  const dateParam = selectedDate.format('YYYY-MM-DD');
  const isTodaySelected = selectedDate.isSame(today, 'day');
  const isPastDate = selectedDate.isBefore(today, 'day');

  const {
    data: missionsData,
    isPending: isMissionsPending,
    isError: isMissionsError,
    error: missionsError,
    refetch: refetchMissions,
  } = useGetMissions({ date: dateParam });

  const { data: summaryData } = useGetMissionSummary(dateParam);
  const { data: proposedRequests } = useGetRegistrationRequests({ statuses: ['PROPOSED'] });
  const { data: pendingVerifications } = useGetCompletionRequests({
    statuses: ['VERIFICATION_REQUESTED'],
  });
  const { data: family } = useGetMyFamily();

  const childMember = family?.members.find((member) => member.familyRole === 'CHILD');
  const growthSummary = useMemo(
    () => ({
      ...MOCK_CHILD_GROWTH,
      childName: childMember?.nickname ?? MOCK_CHILD_GROWTH.childName,
    }),
    [childMember?.nickname],
  );

  const mappedMissions = useMemo(
    () =>
      (missionsData ?? [])
        .filter(
          (mission) => mission.status !== 'PROPOSED' && mission.status !== 'PROPOSAL_REJECTED',
        )
        .map((mission) => toParentHomeMissionItem(mission, selectedDate, today)),
    [missionsData, selectedDate, today],
  );

  const todayStats: TodayMissionStats = useMemo(() => {
    if (summaryData) {
      return {
        totalCount: summaryData.total,
        completedCount: summaryData.completed,
        incompleteCount: summaryData.incomplete,
      };
    }
    const completedCount = mappedMissions.filter((m) => m.progressStatus === 'SUCCESS').length;
    return {
      totalCount: mappedMissions.length,
      completedCount,
      incompleteCount: Math.max(0, mappedMissions.length - completedCount),
    };
  }, [mappedMissions, summaryData]);

  const hasDateMissions = todayStats.totalCount > 0 || mappedMissions.length > 0;
  const hasIncomingRequests = (proposedRequests?.length ?? 0) > 0;
  const pendingReviewCount = pendingVerifications?.length ?? 0;

  const displayFilter: ParentHomeMissionFilter = missionFilter;

  function handleDateChange(date: dayjs.Dayjs) {
    setSelectedDate(date);
    if (date.isBefore(today, 'day')) {
      setMissionFilter('ENDED');
    } else {
      setMissionFilter('ALL');
    }
  }

  const filteredMissions = useMemo(() => {
    if (missionFilter === 'ALL') {
      return isPastDate
        ? mappedMissions
        : mappedMissions.filter((mission) => mission.status === 'ACTIVE');
    }
    return mappedMissions.filter((mission) => mission.status === missionFilter);
  }, [isPastDate, mappedMissions, missionFilter]);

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
        <TodayMissionSummary stats={todayStats} growth={growthSummary} />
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

        {isMissionsPending ? (
          <div className="flex flex-col gap-3 py-2" aria-label="미션 목록을 불러오는 중">
            <div className="bg-fill-alternative h-20 animate-pulse rounded-lg" />
            <div className="bg-fill-alternative h-20 animate-pulse rounded-lg" />
          </div>
        ) : isMissionsError ? (
          <div role="alert" className="-mx-5">
            <Empty
              title="미션을 불러오지 못했어요."
              description={parseMissionError(missionsError).message}
              actionLabel="다시 시도"
              onAction={() => void refetchMissions()}
            />
          </div>
        ) : filteredMissions.length === 0 ? (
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
