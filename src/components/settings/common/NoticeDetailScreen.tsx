'use client';

import { useSearchParams } from 'next/navigation';
import SettingsHeader from '@/components/settings/SettingsHeader';
import SettingsInfoCard from '@/components/settings/SettingsInfoCard';
import { COMMON_SETTINGS_MESSAGES, MOCK_NOTICES } from '@/constants';

export default function NoticeDetailScreen() {
  const searchParams = useSearchParams();
  const parsedId = Number(searchParams.get('noticeId'));
  const notice = MOCK_NOTICES.find((item) => item.id === parsedId) ?? MOCK_NOTICES[0];
  const copy = COMMON_SETTINGS_MESSAGES.notices;

  return (
    <div className="bg-static-white flex min-h-0 flex-1 flex-col">
      <SettingsHeader title={copy.detailTitle} />

      <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto pt-5 pb-8">
        <p className="text-label-alternative [font-feature-settings:'ss10'] text-[13px] leading-[1.385] font-normal tracking-[0.0325px]">
          {notice.categoryLabel}
        </p>

        <SettingsInfoCard title={notice.title} body={notice.createdAt} />

        {notice.paragraphs.map((paragraph) => (
          <p
            key={paragraph}
            className="text-label-alternative [font-feature-settings:'ss10'] text-[13px] leading-[1.385] font-normal tracking-[0.0325px]"
          >
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  );
}
