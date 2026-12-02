'use client';

import { useRouter } from 'next/navigation';
import type { CSSProperties } from 'react';
import { Button, LinkIcon, Users } from '@/components';
import { BrandLogo, LoginDivider } from '@/components/onboarding';
import { ONBOARDING_MESSAGES, ROUTES } from '@/constants';

const BUTTON_TEXT_CLASS = 'text-body-2-normal! leading-[1.467]! tracking-[0.021px]!';

const CHILD_BUTTON_STYLE = {
  '--button-bg': 'var(--color-primary-subtle)',
  '--button-border': 'var(--color-line-normal-normal)',
  '--button-pressed-border': 'var(--color-line-normal-strong)',
  borderWidth: '1.5px',
} as CSSProperties;

export default function OnboardingStartPage() {
  const router = useRouter();
  const { start } = ONBOARDING_MESSAGES;

  return (
    <div className="pt-safe flex min-h-0 flex-1 flex-col">
      <section className="flex flex-1 items-center justify-center pt-11">
        <BrandLogo />
      </section>

      <section className="flex shrink-0 flex-col gap-3 pb-[calc(24px+env(safe-area-inset-bottom,0px))]">
        <LoginDivider label={start.parentDivider} />
        <Button
          size="large"
          width="100%"
          className={BUTTON_TEXT_CLASS}
          iconGap={6}
          leftIcon={<Users size={20} color="var(--color-lavender-grey-50)" aria-hidden />}
          onClick={() => router.push(ROUTES.onboarding.parentSignup)}
        >
          {start.parentAction}
        </Button>

        <LoginDivider label={start.childDivider} />
        <Button
          size="large"
          appearance="outlined"
          width="100%"
          className={BUTTON_TEXT_CLASS}
          style={CHILD_BUTTON_STYLE}
          iconGap={6}
          leftIcon={<LinkIcon size={20} color="var(--color-periwinkle-400)" aria-hidden />}
          onClick={() => router.push(ROUTES.onboarding.inviteCode)}
        >
          {start.childAction}
        </Button>
      </section>
    </div>
  );
}
