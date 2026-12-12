'use client';

import SettingsHeader from '@/components/settings/SettingsHeader';
import SettingsMenuItem from '@/components/settings/SettingsMenuItem';
import SocialAccountBanner from '@/components/settings/SocialAccountBanner';
import { PARENT_SETTINGS_MESSAGES } from '@/constants';

export default function ParentFamilyConsentPage() {
  const copy = PARENT_SETTINGS_MESSAGES.familyConsent;

  return (
    <div className="bg-static-white flex min-h-0 flex-1 flex-col">
      <SettingsHeader title={copy.title} />

      <div className="flex min-h-0 flex-1 flex-col gap-8 overflow-y-auto pt-6 pb-8">
        <SocialAccountBanner variant="neutral" label={copy.statusBanner} />

        <div className="flex flex-col gap-2">
          <SettingsMenuItem chevron={false} label={copy.consentDateLabel} />
          <SettingsMenuItem chevron={false} label={copy.agreedItemsHeading} />

          {copy.items.map((item) => (
            <p
              key={item}
              className="text-label-alternative py-2 [font-feature-settings:'ss10'] text-[14px] leading-[1.429] font-medium tracking-[0.028px]"
            >
              {item}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
