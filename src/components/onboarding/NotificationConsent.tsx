'use client';

import { useRouter } from 'next/navigation';
import { updatePushPreference } from '@/service/user/pushPreferenceApi';
import { useState } from 'react';
import { ChevronDown, Header } from '@/components';
import { ONBOARDING_MESSAGES, ROUTES, type Role } from '@/constants';
import BottomActionBar from './BottomActionBar';
import OnboardingHeading from './OnboardingHeading';

const { notification } = ONBOARDING_MESSAGES;

async function requestPermission() {
  if (typeof window === 'undefined' || !('Notification' in window)) return;
  if (Notification.permission !== 'default') return;
  try {
    await Notification.requestPermission();
  } catch {
    return;
  }
}

export default function NotificationConsent({ role }: { role: Role }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const copy = notification[role];
  const goHome = () => router.replace(ROUTES[role].home);

  async function finish(enabled: boolean) {
    setPending(true);
    await updatePushPreference(enabled).catch(() => undefined);
    goHome();
  }

  async function handleSubmit() {
    setPending(true);
    await requestPermission();
    const granted = typeof Notification !== 'undefined' && Notification.permission === 'granted';
    await finish(granted);
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <Header leading={<span className="size-11" />} />

      <div className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto pt-5">
        <OnboardingHeading title={copy.title} description={copy.description} align="left" />
        <p className="bg-primary-subtle text-label-1-reading text-label-neutral rounded-md px-4 py-3 tracking-[0.028px]">
          {notification.notice}
        </p>
        <button
          type="button"
          disabled={pending}
          onClick={() => void finish(false)}
          className="border-line-normal-normal bg-static-white text-body-2-normal text-label-normal flex h-[50px] w-full items-center justify-between rounded-md border-[1.5px] px-4 font-semibold tracking-[0.021px]"
        >
          {notification.later}
          <ChevronDown size={14} className="text-label-alternative" />
        </button>
      </div>

      <BottomActionBar disabled={pending} onClick={() => void handleSubmit()}>
        {notification.submit}
      </BottomActionBar>
    </div>
  );
}
