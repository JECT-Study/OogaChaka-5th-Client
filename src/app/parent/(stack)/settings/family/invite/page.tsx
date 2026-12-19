'use client';

import dayjs from 'dayjs';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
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

/** 만료 시각이 지나면 다시 그려서 코드를 가린다. */
function useIsExpired(expiresAt: string | null | undefined) {
  const [now, setNow] = useState(() => Date.now());
  const expiresAtMs = expiresAt ? Date.parse(expiresAt) : null;

  useEffect(() => {
    if (expiresAtMs === null) return;
    const remaining = expiresAtMs - Date.now();
    if (remaining <= 0) return;
    const timer = window.setTimeout(() => setNow(Date.now()), remaining + 100);
    return () => window.clearTimeout(timer);
  }, [expiresAtMs]);

  return expiresAtMs === null || expiresAtMs <= now;
}

export default function ParentFamilyInvitePage() {
  const router = useRouter();
  // 초대 코드는 부모에게만 내려오며, 유효한 코드가 없으면 null이다.
  const { data: family } = useGetMyFamily();
  // 방금 발급한 코드가 있으면 가족 조회 결과보다 먼저 쓴다.
  const issued = useOnboardingStore((state) => state.invite);
  const refreshInviteCode = useRefreshInviteCode();

  const copy = PARENT_SETTINGS_MESSAGES.familyInvite;
  const candidate = issued ?? family;
  const isExpired = useIsExpired(candidate?.inviteCodeExpiresAt);
  const inviteCode = !isExpired ? (candidate?.inviteCode ?? null) : null;
  const expiresAtLabel =
    inviteCode && candidate?.inviteCodeExpiresAt
      ? copy.expiresAt(dayjs(candidate.inviteCodeExpiresAt).format('M월 D일 HH:mm'))
      : copy.helperText;

  function handleIssueNewCode() {
    // 새 코드를 받으면 이전 코드는 바로 무효가 된다. 실패 안내는 훅에서 한다.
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
    if (!inviteCode) return;
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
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
            {expiresAtLabel}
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
          disabled={!inviteCode || refreshInviteCode.isPending}
          onClick={handleSaveCode}
        >
          {copy.saveLabel}
        </Button>
      </div>
    </div>
  );
}
