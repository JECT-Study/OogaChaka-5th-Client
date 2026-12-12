'use client';

import SettingsHeader from '@/components/settings/SettingsHeader';
import SettingsInfoCard from '@/components/settings/SettingsInfoCard';
import { COMMON_SETTINGS_MESSAGES, OPEN_SOURCE_LIBRARIES } from '@/constants';

export default function OpenSourceLicensesScreen() {
  const copy = COMMON_SETTINGS_MESSAGES.licenses;

  return (
    <div className="bg-static-white flex min-h-0 flex-1 flex-col">
      <SettingsHeader title={copy.title} />

      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto pt-5 pb-8">
        <SettingsInfoCard title={copy.noticeTitle} body={copy.noticeBody} />

        {OPEN_SOURCE_LIBRARIES.map((library) => (
          <SettingsInfoCard key={library.name} title={library.name} body={library.meta} />
        ))}

        <p className="text-label-alternative [font-feature-settings:'ss10'] text-[13px] leading-[1.385] font-normal tracking-[0.0325px]">
          {copy.footerCaption}
        </p>
      </div>
    </div>
  );
}
