'use client';

import Image from 'next/image';
import { Fragment, useMemo, useState } from 'react';
import {
  Dropdown,
  Empty,
  MissionTitle,
  MissionVerificationCard,
  MissionVerifyTabHeader,
} from '@/components';
import {
  MISSION_VERIFY_FILTERS,
  MISSION_VERIFY_MESSAGES,
  MOCK_MISSION_VERIFICATIONS,
} from '@/constants';
import type {
  MissionVerificationItem,
  MissionVerificationStatusFilter,
} from '@/types/mission/types';

// G08 수행 인증 목록
export default function ParentVerifyPage() {
  const [statusFilter, setStatusFilter] = useState<MissionVerificationStatusFilter>('ENDED');

  const filteredVerifications = useMemo(() => {
    if (statusFilter === 'ALL' || statusFilter === 'ENDED') {
      return MOCK_MISSION_VERIFICATIONS;
    }
    return MOCK_MISSION_VERIFICATIONS.filter((item) => item.status === statusFilter);
  }, [statusFilter]);

  function handleSelectDetail(_verification: MissionVerificationItem) {
    // TODO: 수행 인증 상세 화면 구현 시 라우팅 연결
  }

  return (
    <div className="bg-common-0 flex flex-1 flex-col">
      <MissionVerifyTabHeader activeTab="verify" />

      <section className="flex flex-col gap-2 pt-5">
        <MissionTitle title={MISSION_VERIFY_MESSAGES.title} />
        <p className="text-label-1-normal text-label-alternative [font-feature-settings:'ss10'] font-medium tracking-[0.028px]">
          {MISSION_VERIFY_MESSAGES.description}
        </p>
      </section>

      <section className="mt-9 flex flex-1 flex-col">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-heading-2 text-label-normal [font-feature-settings:'ss10'] whitespace-nowrap">
            {MISSION_VERIFY_MESSAGES.sectionTitle}
          </h2>
          <Dropdown
            active
            variant="neutral"
            list={MISSION_VERIFY_FILTERS}
            value={statusFilter}
            onChange={(value) => setStatusFilter(value as MissionVerificationStatusFilter)}
            icon={<Image src="/figma/mission-filter-chevron.svg" width={24} height={24} alt="" />}
          />
        </div>

        {filteredVerifications.length === 0 ? (
          <div className="flex flex-1 items-center justify-center py-8">
            <Empty
              title={MISSION_VERIFY_MESSAGES.emptyTitle}
              description={MISSION_VERIFY_MESSAGES.emptyDescription}
            />
          </div>
        ) : (
          <ul className="flex flex-col gap-3 py-3">
            {filteredVerifications.map((verification, index) => (
              <Fragment key={verification.verificationId}>
                {index > 0 && (
                  <li
                    role="separator"
                    aria-hidden
                    className="bg-line-normal-alternative -mx-5 h-px"
                  />
                )}
                <li>
                  <MissionVerificationCard
                    verification={verification}
                    onSelectDetail={handleSelectDetail}
                    eager={index < 4}
                  />
                </li>
              </Fragment>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
