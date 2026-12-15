'use client';

import SettingsHeader from '@/components/settings/SettingsHeader';
import SettingsInfoCard from '@/components/settings/SettingsInfoCard';
import { COMMON_SETTINGS_MESSAGES } from '@/constants';

export default function AboutServiceScreen() {
  const copy = COMMON_SETTINGS_MESSAGES.about;

  return (
    <div className="bg-static-white flex min-h-0 flex-1 flex-col">
      <SettingsHeader title={copy.title} />

      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto pt-5 pb-8">
        {copy.cards.map((card) => (
          <SettingsInfoCard key={card.title} title={card.title} body={card.body} />
        ))}
      </div>
    </div>
  );
}
