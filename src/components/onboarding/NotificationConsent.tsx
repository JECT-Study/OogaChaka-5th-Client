'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { ChevronDown, cx, Header } from '@/components';
import { usePopover } from '@/hook/usePopover';
import { updatePushPreference } from '@/service/user/pushPreferenceApi';
import { ONBOARDING_MESSAGES, ROUTES, type Role } from '@/constants';
import BottomActionBar from './BottomActionBar';
import OnboardingHeading from './OnboardingHeading';

const { notification } = ONBOARDING_MESSAGES;

type NotificationOption = (typeof notification.options)[number]['id'];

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

  const [option, setOption] = useState<NotificationOption>('LATER');
  const { containerRef, isOpen, toggle, close } = usePopover();
  const selectedLabel = notification.options.find((item) => item.id === option)?.label;

  async function finish(enabled: boolean) {
    setPending(true);
    await updatePushPreference(enabled).catch(() => undefined);
    goHome();
  }

  async function handleSubmit() {
    if (option === 'LATER') {
      await finish(false);
      return;
    }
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
        <div ref={containerRef} className="relative">
          <button
            type="button"
            disabled={pending}
            aria-haspopup="listbox"
            aria-expanded={isOpen}
            onClick={toggle}
            className="border-line-normal-normal bg-static-white text-body-2-normal text-label-normal flex h-[50px] w-full items-center justify-between rounded-md border-[1.5px] px-4 font-semibold tracking-[0.021px]"
          >
            {selectedLabel}
            <ChevronDown
              size={14}
              className={cx('text-label-alternative transition-transform', isOpen && 'rotate-180')}
            />
          </button>
          {isOpen && (
            <ul
              role="listbox"
              className="border-line-normal-normal bg-static-white absolute top-full right-0 left-0 z-20 mt-1 flex flex-col rounded-[12px] border-[1.5px] p-1 shadow-[0_2px_2px_rgba(143,143,143,0.08),0_4px_3px_rgba(143,143,143,0.1)]"
            >
              {notification.options.map((item) => {
                const selected = item.id === option;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onClick={() => {
                        setOption(item.id);
                        close();
                      }}
                      className={cx(
                        'text-body-1-reading flex h-[42px] w-full items-center rounded-[8px] px-3 text-left',
                        selected ? 'bg-primary-subtle text-label-normal' : 'text-label-neutral',
                      )}
                    >
                      {item.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>

      <BottomActionBar disabled={pending} onClick={() => void handleSubmit()}>
        {notification.submit}
      </BottomActionBar>
    </div>
  );
}
