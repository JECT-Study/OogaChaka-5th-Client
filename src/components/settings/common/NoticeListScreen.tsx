'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import SettingsHeader from '@/components/settings/SettingsHeader';
import SettingsInfoCard from '@/components/settings/SettingsInfoCard';
import SettingsMenuItem from '@/components/settings/SettingsMenuItem';
import { COMMON_SETTINGS_MESSAGES, MOCK_NOTICES } from '@/constants';

interface INoticeListScreenProps {
  getDetailHref: (noticeId: number) => string;
}

export default function NoticeListScreen({ getDetailHref }: INoticeListScreenProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isEmpty = searchParams.get('empty') === '1';
  const copy = COMMON_SETTINGS_MESSAGES.notices;
  const notices = isEmpty ? [] : MOCK_NOTICES;

  return (
    <div className="bg-static-white flex min-h-0 flex-1 flex-col">
      <SettingsHeader title={copy.title} />

      <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto pt-5 pb-8">
        {notices.length === 0 ? (
          <SettingsInfoCard title={copy.emptyTitle} body={copy.emptyBody} />
        ) : (
          notices.map((notice) => (
            <div key={notice.id} className="flex flex-col gap-2">
              <SettingsMenuItem
                label={notice.listTitle}
                onClick={() => router.push(getDetailHref(notice.id))}
              />
              <p className="text-label-alternative [font-feature-settings:'ss10'] text-[13px] leading-[1.385] font-normal tracking-[0.0325px]">
                {notice.relativeTime}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
