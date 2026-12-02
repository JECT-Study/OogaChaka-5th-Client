'use client';

import { useRef } from 'react';
import { DatePicker, Empty, MissionListHeader } from '@/components';
import Modal from '@/components/overlay/Modal';
import { ONBOARDING_MESSAGES } from '@/constants';
import { useOnboardingStore } from '@/store/onboardingStore';

const { home, connectedModal } = ONBOARDING_MESSAGES;

function MissionEmpty() {
  return (
    <Empty
      title={home.emptyTitle}
      description={home.emptyDescription}
      actionLabel={home.emptyAction}
      className="bg-background-normal-alternative -mx-5 w-auto! self-auto!"
    />
  );
}

export default function Home() {
  const missionListRef = useRef<HTMLElement>(null);
  const justConnected = useOnboardingStore((state) => state.justConnected);
  const setJustConnected = useOnboardingStore((state) => state.setJustConnected);

  function closeConnectedModal() {
    setJustConnected(false);
  }

  function goToMissionList() {
    closeConnectedModal();
    missionListRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <>
      <div className="pt-safe flex flex-col pb-6">
        <div className="pt-5">
          <DatePicker type="week" />
        </div>

        <div className="mt-5 flex flex-col">
          <MissionEmpty />
        </div>

        <section className="mt-6 flex flex-col gap-3">
          <h2 className="text-heading-2 text-label-normal">{home.requestTitle}</h2>
          <p className="bg-interaction-disabled border-line-normal-alternative text-body-1-reading text-label-disabled rounded-sm border p-3 [font-feature-settings:'ss10'] tracking-[0.0144px]">
            {home.requestEmpty}
          </p>
        </section>

        <section
          ref={missionListRef}
          className="mt-8 flex scroll-mt-4 flex-col items-center gap-4.25"
        >
          <MissionListHeader />
          <MissionEmpty />
        </section>
      </div>

      <Modal
        open={justConnected}
        onClose={closeConnectedModal}
        thumbnailSrc={null}
        title={connectedModal.title}
        description={connectedModal.description}
        actionLabel={connectedModal.action}
        actionAppearance="filled"
        onAction={goToMissionList}
      />
    </>
  );
}
