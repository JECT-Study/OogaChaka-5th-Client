'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import {
  Dropdown,
  Empty,
  MissionRequestCard,
  MissionTitle,
  MissionVerifyTabHeader,
} from '@/components';
import {
  MISSION_REQUEST_FILTERS,
  MISSION_REQUEST_MESSAGES,
  MOCK_MISSION_REQUESTS,
  ROUTES,
} from '@/constants';
import type { MissionRequestItem, MissionRequestStatusFilter } from '@/types/mission/types';

export default function ParentVerifyRequestsPage() {
  const router = useRouter();
  const [statusFilter, setStatusFilter] = useState<MissionRequestStatusFilter>('PENDING');

  const filteredRequests = useMemo(() => {
    if (statusFilter === 'ALL') {
      return MOCK_MISSION_REQUESTS;
    }
    return MOCK_MISSION_REQUESTS.filter((item) => item.status === statusFilter);
  }, [statusFilter]);

  function handleSelectDetail(request: MissionRequestItem) {
    router.push(ROUTES.parent.missionProposalDetail(request.requestId));
  }

  return (
    <div className="bg-common-0 flex flex-1 flex-col">
      <MissionVerifyTabHeader activeTab="requests" />

      <section className="flex flex-col gap-2 pt-5">
        <MissionTitle title={MISSION_REQUEST_MESSAGES.title} />
        <p className="text-label-1-normal text-label-alternative [font-feature-settings:'ss10'] font-medium tracking-[0.028px]">
          {MISSION_REQUEST_MESSAGES.description}
        </p>
      </section>

      <section className="mt-9 flex flex-1 flex-col">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-heading-2 text-label-normal [font-feature-settings:'ss10'] whitespace-nowrap">
            {MISSION_REQUEST_MESSAGES.sectionTitle}
          </h2>
          <Dropdown
            active
            variant="neutral"
            list={MISSION_REQUEST_FILTERS}
            value={statusFilter}
            onChange={(value) => setStatusFilter(value as MissionRequestStatusFilter)}
            icon={<Image src="/figma/mission-filter-chevron.svg" width={24} height={24} alt="" />}
          />
        </div>

        {filteredRequests.length === 0 ? (
          <div className="flex flex-1 items-center justify-center py-8">
            <Empty
              title={MISSION_REQUEST_MESSAGES.emptyTitle}
              description={MISSION_REQUEST_MESSAGES.emptyDescription}
            />
          </div>
        ) : (
          <ul className="flex flex-col gap-3 py-3">
            {filteredRequests.map((request) => (
              <li key={request.requestId}>
                <MissionRequestCard request={request} onSelectDetail={handleSelectDetail} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
