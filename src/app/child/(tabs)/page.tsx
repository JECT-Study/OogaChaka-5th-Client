'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { ChildMissionCard, GrowthCard } from '@/components/child';
import { Dropdown, Empty } from '@/components';
import { ROUTES } from '@/constants';
import { CHILD_HOME_MESSAGES } from '@/constants/child';
import { useRequireRole } from '@/hook/useRequireRole';
import { useGetChildHome } from '@/service/child';
import type { ChildMissionFilter } from '@/types/child/types';

export default function ChildHomePage() {
  const router = useRouter();
  const allowed = useRequireRole('child');
  const [filter, setFilter] = useState<ChildMissionFilter>('ACTIVE');
  const { data, isPending, isError, refetch } = useGetChildHome(filter);

  if (!allowed) return null;

  if (isError && !data) {
    return (
      <div className="-mx-5 flex flex-1 items-center">
        <Empty
          title={CHILD_HOME_MESSAGES.loadFailed}
          actionLabel={CHILD_HOME_MESSAGES.retry}
          onAction={() => void refetch()}
        />
      </div>
    );
  }

  if (isPending || !data) return null;

  const { growth, today, missions } = data;

  return (
    <div className="flex flex-col gap-6 pt-[calc(var(--safe-area-top)+20px)] pb-6">
      <GrowthCard growth={growth} />

      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-heading-2 text-label-normal [font-feature-settings:'ss10'] whitespace-nowrap">
            {CHILD_HOME_MESSAGES.sectionTitle[filter]}
          </h2>
          <Dropdown
            active
            variant="neutral"
            list={CHILD_HOME_MESSAGES.filters}
            value={filter}
            onChange={(value) => setFilter(value as ChildMissionFilter)}
            icon={<Image src="/figma/mission-filter-chevron.svg" width={24} height={24} alt="" />}
          />
        </div>

        {filter !== 'ENDED' && today.totalCount > 0 && (
          <div className="bg-secondary-rest text-static-white flex items-center gap-4 rounded-md p-4 whitespace-nowrap [font-feature-settings:'ss10']">
            <p className="text-label-1-normal">{CHILD_HOME_MESSAGES.todayTitle(today.totalCount)}</p>
            <p className="text-label-2 truncate">
              {CHILD_HOME_MESSAGES.todayDetail(
                today.inProgressCount,
                today.retryCount,
                today.pendingApprovalCount,
              )}
            </p>
          </div>
        )}

        {missions.length === 0 ? (
          <div className="-mx-5">
            <Empty
              title={CHILD_HOME_MESSAGES.empty[filter]}
              description={CHILD_HOME_MESSAGES.emptyDescription}
            />
          </div>
        ) : (
          <ul className="flex flex-col gap-2">
            {missions.map((mission) => (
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
    </div>
  );
}
