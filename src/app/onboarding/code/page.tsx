'use client';

import { useRouter } from 'next/navigation';
import { useId, useState } from 'react';
import { Header, LinkIcon, snackbar } from '@/components';
import { BottomActionBar, CodeInput, OnboardingHeading } from '@/components/onboarding';
import { FAMILY_ERROR_MESSAGES, ONBOARDING_MESSAGES, ROUTES } from '@/constants';
import { useAcceptInvitation } from '@/service/family';
import { INVITE_CODE_LENGTH } from '@/types/family/types';

const { inviteCode } = ONBOARDING_MESSAGES;

function readCodeFromUrl() {
  if (typeof window === 'undefined') return '';
  const code = new URLSearchParams(window.location.search).get('code') ?? '';
  return /^\d+$/.test(code) ? code.slice(0, INVITE_CODE_LENGTH) : '';
}

export default function InviteCodePage() {
  const router = useRouter();
  const noticeId = useId();
  const [code, setCode] = useState(readCodeFromUrl);
  const [expired, setExpired] = useState(false);

  const acceptInvitation = useAcceptInvitation({
    onSuccess: () => {
      snackbar(inviteCode.success, { message: true, position: 'bottom-center' });
      router.replace(ROUTES.onboarding.childNotification);
    },
    onError: (message) => {
      setExpired(message === FAMILY_ERROR_MESSAGES.INVITATION_EXPIRED);
      snackbar(message, { message: false, position: 'bottom-center' });
    },
  });

  function handleChange(next: string) {
    setCode(next);
    if (expired) setExpired(false);
  }

  const canSubmit = code.length === INVITE_CODE_LENGTH && !acceptInvitation.isPending;

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <Header />

      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto pt-5">
        <OnboardingHeading title={inviteCode.title} align="left" />

        <div className="flex flex-1 items-center justify-center pb-15">
          <section className="border-line-normal-normal flex w-full flex-col items-center gap-5 rounded-md border p-4">
            <div className="flex w-full flex-col items-center gap-4">
              <p className="text-headline-1-normal text-primary-strong flex items-center gap-1.5 tracking-[-0.0072px]">
                <LinkIcon size={20} color="var(--color-periwinkle-400)" aria-hidden />
                {inviteCode.label}
              </p>
              <CodeInput
                value={code}
                onChange={handleChange}
                length={INVITE_CODE_LENGTH}
                disabled={acceptInvitation.isPending}
                ariaLabel={inviteCode.inputAriaLabel}
                describedBy={noticeId}
              />
            </div>
            <p
              id={noticeId}
              className="text-label-2 text-neutral-60 text-center tracking-[0.0325px] [font-feature-settings:'ss10']"
            >
              {expired ? inviteCode.expired : inviteCode.expiryNotice}
            </p>
          </section>
        </div>
      </div>

      <BottomActionBar disabled={!canSubmit} onClick={() => acceptInvitation.mutate({ code })}>
        {inviteCode.submit}
      </BottomActionBar>
    </div>
  );
}
