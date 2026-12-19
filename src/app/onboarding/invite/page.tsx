'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { CopyIcon, Header, LinkIcon, snackbar } from '@/components';
import { BottomActionBar, CodeDisplay, OnboardingHeading } from '@/components/onboarding';
import { ONBOARDING_MESSAGES, ROUTES } from '@/constants';
import { useRequireRole } from '@/hook/useRequireRole';
import { useGetMyFamily, useRefreshInviteCode } from '@/service/family';
import { useOnboardingStore } from '@/store/onboardingStore';
import { INVITE_CODE_LENGTH } from '@/types/family/types';

const { invite, inviteShare } = ONBOARDING_MESSAGES;

function formatRemain(ms: number) {
  const total = Math.max(0, Math.ceil(ms / 1000));
  if (total >= 3600) {
    return `${Math.floor(total / 3600)}시간 ${Math.floor((total % 3600) / 60)}분`;
  }
  const minutes = Math.floor(total / 60);
  const seconds = String(total % 60).padStart(2, '0');
  return `${minutes}:${seconds}`;
}

export default function InviteChildPage() {
  const router = useRouter();
  const allowed = useRequireRole('parent');
  const stored = useOnboardingStore((state) => state.invite);
  const { data: family, isError } = useGetMyFamily(allowed && stored === null);
  const refresh = useRefreshInviteCode();
  const [now, setNow] = useState(() => Date.now());

  const code = stored?.inviteCode ?? family?.inviteCode ?? null;
  const expiresAt = stored?.inviteCodeExpiresAt ?? family?.inviteCodeExpiresAt ?? null;
  const remain = expiresAt ? Date.parse(expiresAt) - now : 0;
  const expired = code === null || remain <= 0;

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (allowed && isError) router.replace(ROUTES.onboarding.childProfile);
  }, [allowed, isError, router]);

  if (!allowed) return null;

  async function copyCode() {
    if (!code || expired) return;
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
              <div className={expired ? 'flex items-center gap-2 opacity-40' : 'flex items-center gap-2'}>
                <CodeDisplay
                  code={code ?? ''}
                  length={INVITE_CODE_LENGTH}
                  ariaLabel={inviteShare.codeAriaLabel(code ?? '')}
                />
                <button
                  type="button"
                  aria-label={inviteShare.copyAriaLabel}
                  disabled={expired}
                  onClick={() => void copyCode()}
                  className="flex h-15 w-10 items-center justify-center rounded-md"
                >
                  <CopyIcon size={24} color="var(--color-label-neutral)" aria-hidden />
                </button>
              </div>
            </div>
            <p className="text-label-2 text-neutral-60 text-center tracking-[0.0325px] [font-feature-settings:'ss10']">
              {expired ? invite.expiredNotice : invite.expiryNotice(formatRemain(remain))}
            </p>
            {expired && (
              <button
                type="button"
                disabled={refresh.isPending}
                onClick={() => refresh.mutate()}
                className="text-label-1-normal text-primary-strong underline underline-offset-2 disabled:opacity-40"
              >
                {invite.refresh}
              </button>
            )}
          </section>
        </div>
      </div>

      <BottomActionBar onClick={() => router.replace(ROUTES.onboarding.parentNotification)}>
        {invite.done}
      </BottomActionBar>
    </div>
  );
}
