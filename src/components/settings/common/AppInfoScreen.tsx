'use client';

import { useSearchParams } from 'next/navigation';
import { Button, snackbar } from '@/components';
import { SETTINGS_SECONDARY_BUTTON_STYLE } from '@/components/settings/buttonStyles';
import SettingsHeader from '@/components/settings/SettingsHeader';
import SettingsInfoCard from '@/components/settings/SettingsInfoCard';
import { COMMON_SETTINGS_MESSAGES } from '@/constants';

export default function AppInfoScreen() {
  const searchParams = useSearchParams();
  const updateAvailable = searchParams.get('updateAvailable') === '1';
  const copy = COMMON_SETTINGS_MESSAGES.appInfo;

  function handleUpdateClick() {
    snackbar(copy.updateToast, {
      message: false,
      position: 'bottom-center',
    });
  }

  return (
    <div className="bg-static-white flex min-h-0 flex-1 flex-col">
      <SettingsHeader title={copy.title} />

      <div className="flex min-h-0 flex-1 flex-col gap-8 overflow-y-auto pt-5 pb-6">
        <SettingsInfoCard title={copy.appTitle} body={copy.appSubtitle} />

        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="text-label-alternative [font-feature-settings:'ss10'] text-[13px] leading-[1.385] font-normal tracking-[0.0325px]">
              {copy.versionHeading}
            </span>
            <span className="text-label-alternative [font-feature-settings:'ss10'] text-[13px] leading-[1.385] font-normal tracking-[0.0325px]">
              {copy.versionLabel}
            </span>
          </div>

          <SettingsInfoCard
            title={updateAvailable ? copy.updateTitle : copy.latestTitle}
            body={updateAvailable ? copy.updateBody : copy.latestBody}
          />
        </div>
      </div>

      {updateAvailable && (
        <div className="to-static-white -mx-5 shrink-0 bg-gradient-to-b from-transparent to-20% px-5 pt-10 pb-[calc(20px+env(safe-area-inset-bottom,0px))]">
          <Button
            size="large"
            variant="neutral"
            appearance="filled"
            width="100%"
            style={SETTINGS_SECONDARY_BUTTON_STYLE}
            onClick={handleUpdateClick}
          >
            {copy.updateButtonLabel}
          </Button>
        </div>
      )}
    </div>
  );
}
