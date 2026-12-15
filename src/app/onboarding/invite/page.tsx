'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { CopyIcon, Header, LinkIcon, snackbar } from '@/components';
import { BottomActionBar, CodeDisplay, OnboardingHeading } from '@/components/onboarding';
import { ONBOARDING_MESSAGES, ROUTES } from '@/constants';
import { useRequireRole } from '@/hook/useRequireRole';
import { useOnboardingStore } from '@/store/onboardingStore';
import { INVITE_CODE_LENGTH } from '@/types/family/types';

const { invite, inviteShare } = ONBOARDING_MESSAGES;

export default function InviteChildPage() {
  const router = useRouter();
  const allowed = useRequireRole('parent');
  const code = useOnboardingStore((state) => state.invitation?.code ?? null);

  useEffect(() => {
    if (allowed && code === null) router.replace(ROUTES.onboarding.childProfile);
  }, [allowed, code, router]);

  if (!allowed || code === null) return null;

  async function copyCode() {
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
      snackbar(invite.copied, { message: true, position: 'bottom-center' });
    } catch {
      snackbar(invite.copyFailed, { message: false, position: 'bottom-center' });
    }
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <Header />

      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto pt-16">
        <OnboardingHeading title={invite.title} description={invite.description} />

        <div className="flex flex-1 items-center justify-center pb-15">
          <section className="bg-primary-subtle flex w-full flex-col items-center gap-5 rounded-md p-4">
            <div className="flex w-full flex-col items-center gap-4">
              <p className="text-headline-1-normal text-primary-strong flex items-center gap-1.5 tracking-[-0.0072px]">
                <LinkIcon size={20} color="var(--color-periwinkle-400)" aria-hidden />
                {invite.codeLabel}
              </p>
              <div className="flex items-center gap-2">
                <CodeDisplay
                  code={code}
                  length={INVITE_CODE_LENGTH}
                  ariaLabel={inviteShare.codeAriaLabel(code)}
                />
                <button
                  type="button"
                  aria-label={inviteShare.copyAriaLabel}
                  onClick={() => void copyCode()}
                  className="flex h-15 w-10 items-center justify-center rounded-md"
                >
                  <CopyIcon size={24} color="var(--color-label-neutral)" aria-hidden />
                </button>
              </div>
            </div>
            <p className="text-label-2 text-neutral-60 text-center tracking-[0.0325px] [font-feature-settings:'ss10']">
              {invite.expiryNotice}
            </p>
          </section>
        </div>
      </div>

      <BottomActionBar onClick={() => router.replace(ROUTES.onboarding.parentNotification)}>
        {invite.done}
      </BottomActionBar>
    </div>
  );
}
