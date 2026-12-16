'use client';

import { useSearchParams } from 'next/navigation';
import { Button, snackbar } from '@/components';
import { SETTINGS_SECONDARY_BUTTON_STYLE } from '@/components/settings/buttonStyles';
import SettingsHeader from '@/components/settings/SettingsHeader';
import SettingsInfoCard from '@/components/settings/SettingsInfoCard';
import ToggleSwitch from '@/components/settings/ToggleSwitch';
import { COMMON_SETTINGS_MESSAGES } from '@/constants';
import { useGetPushPreference, useUpdatePushPreference } from '@/service/user';

export default function PushNotificationScreen() {
  const searchParams = useSearchParams();
  const { data: preference } = useGetPushPreference();
  const updatePreference = useUpdatePushPreference();
  // 서버 기본값은 true이며, 응답 전에는 토글을 막는다.
  const pushEnabled = preference?.enabled ?? true;

  const copy = COMMON_SETTINGS_MESSAGES.notifications;
  const devicePermissionParam = searchParams.get('devicePermission');
  const isDevicePermissionDenied = devicePermissionParam === 'denied';

  function handleOpenDeviceSettings() {
    snackbar(copy.openDeviceSettingsToast, {
      message: false,
      position: 'bottom-center',
    });
  }

  return (
    <div className="bg-static-white flex min-h-0 flex-1 flex-col">
      <SettingsHeader title={copy.title} />

      <div className="flex min-h-0 flex-1 flex-col gap-8 overflow-y-auto pt-5 pb-6">
        <div className="flex h-[44px] w-full items-center justify-between">
          <span className="text-label-normal text-[18px] leading-[1.445] font-normal tracking-[-0.0072px]">
            {copy.pushLabel}
          </span>
          <ToggleSwitch
            checked={pushEnabled}
            onChange={(next) => updatePreference.mutate(next)}
            ariaLabel={copy.pushLabel}
            disabled={!preference || updatePreference.isPending}
          />
        </div>

        <div className="flex flex-col gap-4">
          <SettingsInfoCard
            title={copy.appPushTitle}
            body={pushEnabled ? copy.appPushOnBody : copy.appPushOffBody}
          />

          <SettingsInfoCard
            title={copy.devicePermissionTitle}
            body={
              isDevicePermissionDenied
                ? copy.devicePermissionDeniedBody
                : copy.devicePermissionGrantedBody
            }
          />

          <p className="text-label-alternative [font-feature-settings:'ss10'] text-[13px] leading-[1.385] font-normal tracking-[0.0325px]">
            {copy.helperText}
          </p>
        </div>
      </div>

      {isDevicePermissionDenied && (
        <div className="to-static-white -mx-5 shrink-0 bg-gradient-to-b from-transparent to-20% px-5 pt-10 pb-[calc(20px+env(safe-area-inset-bottom,0px))]">
          <Button
            size="large"
            variant="neutral"
            appearance="filled"
            width="100%"
            style={SETTINGS_SECONDARY_BUTTON_STYLE}
            onClick={handleOpenDeviceSettings}
          >
            {copy.openDeviceSettingsLabel}
          </Button>
        </div>
      )}
    </div>
  );
}
