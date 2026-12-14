'use client';

import { useRouter } from 'next/navigation';
import { Button, snackbar } from '@/components';
import {
  SETTINGS_OUTLINED_PRIMARY_STYLE,
  SETTINGS_SECONDARY_BUTTON_STYLE,
} from '@/components/settings/buttonStyles';
import SettingsHeader from '@/components/settings/SettingsHeader';
import SettingsInfoCard from '@/components/settings/SettingsInfoCard';
import { PARENT_SETTINGS_MESSAGES } from '@/constants';
import { useParentSettingsStore } from '@/store/useParentSettingsStore';

export default function ParentFamilyInvitePage() {
  const router = useRouter();
  const inviteCode = useParentSettingsStore((state) => state.inviteCode);
  const regenerateInviteCode = useParentSettingsStore((state) => state.regenerateInviteCode);

  const copy = PARENT_SETTINGS_MESSAGES.familyInvite;

  function handleIssueNewCode() {
    regenerateInviteCode();
    snackbar(copy.newCodeToast, {
      message: true,
      position: 'bottom-center',
      style: { marginBottom: '80px' },
    });
  }

  function handleSaveCode() {
    if (inviteCode && typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(inviteCode).catch(() => {});
    }
    snackbar(copy.savedToast, {
      message: true,
      position: 'bottom-center',
    });
    router.back();
  }

  return (
    <div className="bg-static-white flex min-h-0 flex-1 flex-col">
      <SettingsHeader title={copy.title} />

      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto pt-6 pb-6">
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-4">
            <SettingsInfoCard title={copy.inviteCardTitle} body={copy.inviteCardBody} />
            <SettingsInfoCard title={copy.codeCardTitle} body={inviteCode ?? copy.maskedCode} />
          </div>

          <p className="text-label-alternative [font-feature-settings:'ss10'] text-[13px] leading-[1.385] font-normal tracking-[0.0325px]">
            {copy.helperText}
          </p>
        </div>
      </div>

      <div className="to-static-white -mx-5 flex shrink-0 flex-col gap-5 bg-gradient-to-b from-transparent to-20% px-5 pt-10 pb-[calc(20px+env(safe-area-inset-bottom,0px))]">
        <Button
          size="large"
          variant="primary"
          appearance="outlined"
          width="100%"
          style={SETTINGS_OUTLINED_PRIMARY_STYLE}
          onClick={handleIssueNewCode}
        >
          {copy.newCodeLabel}
        </Button>

        <Button
          size="large"
          variant="neutral"
          appearance="filled"
          width="100%"
          style={SETTINGS_SECONDARY_BUTTON_STYLE}
          onClick={handleSaveCode}
        >
          {copy.saveLabel}
        </Button>
      </div>
    </div>
  );
}
