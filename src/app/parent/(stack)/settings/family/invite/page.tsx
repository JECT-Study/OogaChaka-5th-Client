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
import { useGetMyFamily, useRefreshInviteCode } from '@/service/family';
import { useOnboardingStore } from '@/store/onboardingStore';

export default function ParentFamilyInvitePage() {
  const router = useRouter();
  const { data: family } = useGetMyFamily();
  const issued = useOnboardingStore((state) => state.invite);
  const refreshInviteCode = useRefreshInviteCode();

  const candidate = issued ?? (family?.inviteCode && family.inviteCodeExpiresAt
    ? { inviteCode: family.inviteCode, inviteCodeExpiresAt: family.inviteCodeExpiresAt }
    : null);
  const inviteCode =
    candidate && Date.parse(candidate.inviteCodeExpiresAt) > Date.now() ? candidate.inviteCode : null;

  const copy = PARENT_SETTINGS_MESSAGES.familyInvite;

  function handleIssueNewCode() {
    refreshInviteCode.mutate(undefined, {
      onSuccess: () =>
        snackbar(copy.newCodeToast, {
          message: true,
          position: 'bottom-center',
          style: { marginBottom: '80px' },
        }),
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
          disabled={refreshInviteCode.isPending}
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
