'use client';

import SettingsHeader from '@/components/settings/SettingsHeader';
import SettingsInfoCard from '@/components/settings/SettingsInfoCard';
import { COMMON_SETTINGS_MESSAGES } from '@/constants';

export default function TermsScreen() {
  const copy = COMMON_SETTINGS_MESSAGES.terms;

  return (
    <div className="bg-static-white flex min-h-0 flex-1 flex-col">
      <SettingsHeader title={copy.title} />

      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto pt-5 pb-8">
        <p className="text-label-alternative [font-feature-settings:'ss10'] text-[13px] leading-[1.385] font-normal tracking-[0.0325px]">
          {copy.effectiveDate}
        </p>

        {copy.cards.map((card) => (
          <SettingsInfoCard key={card.title} title={card.title} body={card.body} />
        ))}
      </div>
    </div>
  );
}
