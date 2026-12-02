'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { snackbar } from '@/components';
import {
  BottomActionBar,
  InviteProgressTracker,
  OnboardingHeader,
  OnboardingHeading,
  OnboardingTopBar,
} from '@/components/onboarding';
import { ONBOARDING_MESSAGES, ONBOARDING_PROGRESS, ROUTES } from '@/constants';
import { useRequireRole } from '@/hook/useRequireRole';
import { useCancelInvitation, useGetInvitation } from '@/service/family';
import { useOnboardingStore } from '@/store/onboardingStore';

const { waiting, topBar } = ONBOARDING_MESSAGES;
const STEPS = [waiting.steps.sent, waiting.steps.waiting, waiting.steps.connected] as const;

export default function InviteWaitingPage() {
  const router = useRouter();
  const allowed = useRequireRole('parent');
  const invitation = useOnboardingStore((state) => state.invitation);
  const setInvitation = useOnboardingStore((state) => state.setInvitation);
  const setJustConnected = useOnboardingStore((state) => state.setJustConnected);

  const invitationId = invitation?.invitationId ?? null;
  const { data } = useGetInvitation(allowed ? invitationId : null);
  const status = data?.status ?? invitation?.status;
  const connected = status === 'ACCEPTED';

  const cancelInvitation = useCancelInvitation({
    onSuccess: () => {
      snackbar(waiting.canceled, { message: true, position: 'bottom-center' });
      router.replace(ROUTES.onboarding.inviteShare);
    },
  });

  useEffect(() => {
    if (allowed && invitationId === null) router.replace(ROUTES.onboarding.inviteShare);
  }, [allowed, invitationId, router]);

  useEffect(() => {
    if (status !== 'EXPIRED' && status !== 'CANCELED') return;
    snackbar(waiting.expired, { message: false, position: 'bottom-center' });
    setInvitation(null);
    router.replace(ROUTES.onboarding.inviteShare);
  }, [status, setInvitation, router]);

  function handleNext() {
    setJustConnected(true);
    router.replace(ROUTES.parent.home);
  }

  if (!allowed || invitationId === null) return null;

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <OnboardingHeader progress={connected ? 1 : ONBOARDING_PROGRESS.inviteWaiting}>
        <OnboardingTopBar
          trailingLabel={topBar.cancel}
          disabled={connected || cancelInvitation.isPending}
          onBack={() => router.back()}
          onTrailing={() => cancelInvitation.mutate(invitationId)}
        />
      </OnboardingHeader>

      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto pt-12.5">
        <OnboardingHeading title={waiting.title} description={waiting.description} />
        <div aria-live="polite" className="flex flex-1 items-end justify-center pt-10 pb-6">
          <InviteProgressTracker
            steps={STEPS}
            activeIndex={connected ? 2 : 1}
            completed={connected}
          />
        </div>
      </div>

      <BottomActionBar disabled={!connected} onClick={handleNext}>
        {topBar.next}
      </BottomActionBar>
    </div>
  );
}
