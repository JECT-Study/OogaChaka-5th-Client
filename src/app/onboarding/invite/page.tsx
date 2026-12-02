'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import {
  BottomActionBar,
  OnboardingHeader,
  OnboardingHeading,
  OnboardingTopBar,
} from '@/components/onboarding';
import { ONBOARDING_MESSAGES, ONBOARDING_PROGRESS, ROUTES } from '@/constants';
import { useRequireRole } from '@/hook/useRequireRole';
import { useOnboardingStore } from '@/store/onboardingStore';

const { invite, topBar } = ONBOARDING_MESSAGES;

export default function InviteChildPage() {
  const router = useRouter();
  const allowed = useRequireRole('parent');
  const hasInvitation = useOnboardingStore((state) => state.invitation !== null);

  useEffect(() => {
    if (allowed && !hasInvitation) router.replace(ROUTES.onboarding.inviteShare);
  }, [allowed, hasInvitation, router]);

  if (!allowed || !hasInvitation) return null;

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <OnboardingHeader progress={ONBOARDING_PROGRESS.invite}>
        <OnboardingTopBar
          trailingLabel={topBar.skip}
          onBack={() => router.back()}
          onTrailing={() => router.replace(ROUTES.parent.home)}
        />
      </OnboardingHeader>

      <div className="min-h-0 flex-1 overflow-y-auto pt-12.5">
        <OnboardingHeading title={invite.title} description={invite.description} />
      </div>

      <BottomActionBar onClick={() => router.push(ROUTES.onboarding.inviteWaiting)}>
        {topBar.next}
      </BottomActionBar>
    </div>
  );
}
