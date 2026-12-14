'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { Button } from '@/components';
import { SETTINGS_OUTLINED_PRIMARY_STYLE } from '@/components/settings/buttonStyles';
import SettingsHeader from '@/components/settings/SettingsHeader';
import SettingsMenuItem from '@/components/settings/SettingsMenuItem';
import SocialAccountBanner from '@/components/settings/SocialAccountBanner';
import {
  PARENT_SETTINGS_MESSAGES,
  ROUTES,
  SOCIAL_PROVIDERS,
  type SocialProviderId,
} from '@/constants';

function resolveProvider(raw: string | null): SocialProviderId {
  if (raw === 'naver' || raw === 'google') {
    return raw;
  }
  return 'kakao';
}

function ConnectedServiceDetailContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const providerId = resolveProvider(searchParams.get('provider'));
  const provider = SOCIAL_PROVIDERS[providerId];
  const copy = PARENT_SETTINGS_MESSAGES.connectedService;

  return (
    <div className="bg-static-white flex min-h-0 flex-1 flex-col">
      <SettingsHeader title={copy.title} />

      <div className="flex min-h-0 flex-1 flex-col gap-8 overflow-y-auto pt-6 pb-6">
        <SocialAccountBanner variant={provider.bannerVariant} label={provider.bannerLabel} />

        <div className="flex flex-col gap-2">
          <SettingsMenuItem
            chevron={false}
            label={copy.connectedDateLabel(provider.connectedDate)}
          />
          <SettingsMenuItem chevron={false} label={copy.usageInfoLabel} />

          <p className="text-label-alternative py-2 [font-feature-settings:'ss10'] text-[14px] leading-[1.429] font-medium tracking-[0.028px]">
            {copy.profileScope}
          </p>
          <p className="text-label-alternative py-2 [font-feature-settings:'ss10'] text-[14px] leading-[1.429] font-medium tracking-[0.028px]">
            {provider.requiredEmailScope}
          </p>
        </div>
      </div>

      <div className="to-static-white -mx-5 shrink-0 bg-gradient-to-b from-transparent to-20% px-5 pt-10 pb-[calc(20px+env(safe-area-inset-bottom,0px))]">
        <Button
          size="large"
          variant="primary"
          appearance="outlined"
          width="100%"
          style={SETTINGS_OUTLINED_PRIMARY_STYLE}
          onClick={() => router.push(ROUTES.parent.settingsAccountReset(providerId))}
        >
          {copy.disconnectLabel}
        </Button>
      </div>
    </div>
  );
}

export default function ParentConnectedServiceDetailPage() {
  return (
    <Suspense fallback={<div className="bg-static-white flex min-h-0 flex-1 flex-col" />}>
      <ConnectedServiceDetailContent />
    </Suspense>
  );
}
