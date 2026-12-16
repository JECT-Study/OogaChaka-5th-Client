'use client';

import dayjs, { type Dayjs } from 'dayjs';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { ChevronDown, DatePicker, Dropdown, Empty, MissionTitle } from '@/components';
import { ChildMissionCard } from '@/components/child';
import { CHILD_MISSION_MESSAGES as M, ROUTES } from '@/constants';
import { useRequireRole } from '@/hook/useRequireRole';
import { useGetMissionBoard } from '@/service/child';
import type { ChildMissionSort } from '@/types/child/mission';

export default function ChildMissionPage() {
  const router = useRouter();
  const allowed = useRequireRole('child');
  const [date, setDate] = useState<Dayjs>(() => dayjs());
  const [sort, setSort] = useState<ChildMissionSort>('LATEST');
  const { data, isError, refetch } = useGetMissionBoard(date.format('YYYY-MM-DD'), sort);

  if (!allowed) return null;

  return (
    <div className="flex flex-col pb-6 [font-feature-settings:'ss10']">
      <div className="bg-static-white pt-safe sticky top-0 z-20 -mx-5 px-5 pb-4">
        <div className="flex items-center justify-between py-2">
          <h1 className="text-label-strong text-[22px] leading-[1.364] font-semibold tracking-[-0.0946px]">
            {M.pageTitle}
          </h1>
          <button
            type="button"
            onClick={() => router.push(ROUTES.child.missionChatList())}
            className="bg-neutral-5 text-label-1-normal text-label-neutral rounded-[8px] px-3 py-2 active:opacity-80"
          >
            {M.chatButton}
          </button>
        </div>
        <DatePicker type="week" initialDate={date} onChangeDate={setDate} />
      </div>

      {isError && !data ? (
        <div className="-mx-5">
          <Empty title={M.loadFailed} actionLabel={M.retry} onAction={() => void refetch()} />
        </div>
      ) : (
        data && (
          <>
            <section className="bg-lavender-grey-50 -mx-5 flex flex-col gap-5 px-5 py-6">
              <MissionTitle title={M.todayTitle} count={data.today.totalCount} />
              {data.today.totalCount === 0 ? (
                <p className="text-body-1-reading text-label-assistive py-4 text-center">
                  {M.emptyToday}
                </p>
              ) : (
                <>
                  <div className="bg-static-white flex items-center overflow-hidden rounded-md">
                    {[
                      { value: data.today.completedCount, label: M.completed },
                      { value: data.today.incompleteCount, label: M.incomplete },
                    ].map((stat, index) => (
                      <div
                        key={stat.label}
                        className={`flex flex-1 flex-col items-center gap-1 py-[17px] text-[14px] leading-[1.429] ${index === 0 ? 'border-line-normal-alternative border-r' : ''}`}
                      >
                        <span className="text-lavender-grey-900 font-bold">{stat.value}</span>
                        <span className="text-label-alternative font-medium">{stat.label}</span>
                      </div>
                    ))}
                  </div>
                  <ul className="bg-static-white flex flex-col rounded-md px-4">
                    {data.today.items.map((item, index) => (
                      <li
                        key={item.missionId}
                        className={index > 0 ? 'border-line-normal-alternative border-t' : ''}
                      >
                        <button
                          type="button"
                          onClick={() => router.push(ROUTES.child.missionDetail(item.missionId))}
                          className="flex w-full items-center gap-2 py-3 text-left"
                        >
                          <span className="text-label-1-reading text-label-normal min-w-0 flex-1 truncate">
                            {item.title}
                          </span>
                          <span className="bg-primary-subtle text-caption-2 text-primary-normal rounded-[6px] px-1.5 py-1 font-medium">
                            {M.pointChip}
                          </span>
                          <span className="text-label-1-normal text-label-neutral">
                            {M.points(item.points)}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </section>

            <section className="mt-7 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h2 className="text-heading-2 text-label-normal">{M.requestTitle}</h2>
                <button
                  type="button"
                  onClick={() => router.push(ROUTES.child.missionChatList('REQUEST'))}
                  className="text-label-1-reading text-label-neutral"
                >
                  {M.requestAll}
                </button>
              </div>
              <p className="text-label-1-reading text-label-alternative -mt-2">
                {M.requestDescription}
              </p>
              <button
                type="button"
                onClick={() => router.push(ROUTES.child.missionRequest)}
                className="bg-primary-subtle border-line-normal-normal text-body-2-normal text-primary-strong flex h-12 items-center justify-between rounded-[8px] border px-4 active:opacity-80"
              >
                {M.requestAction}
                <ChevronDown size={14} className="text-label-alternative -rotate-90" />
              </button>
            </section>

            <section className="mt-7 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-heading-2 text-label-normal">{M.listTitle}</h2>
                <Dropdown
                  active
                  variant="neutral"
                  list={M.sorts}
                  value={sort}
                  onChange={(value) => setSort(value as ChildMissionSort)}
                  icon={
                    <Image src="/figma/mission-filter-chevron.svg" width={24} height={24} alt="" />
                  }
                />
              </div>
              {data.missions.length === 0 ? (
                <div className="-mx-5">
                  <Empty title={M.emptyList} description={M.emptyDescription} />
                </div>
              ) : (
                <ul className="flex flex-col gap-2">
                  {data.missions.map((mission) => (
                    <li key={mission.missionId}>
                      <ChildMissionCard
                        mission={mission}
                        onSelect={(item) => router.push(ROUTES.child.missionDetail(item.missionId))}
                      />
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </>
        )
      )}
    </div>
  );
}
