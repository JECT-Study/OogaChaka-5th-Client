'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, type CSSProperties } from 'react';
import { Button, ChevronLeft, IconButton, MarketPointBadge, snackbar } from '@/components';
import { MISSION_PROPOSAL_MESSAGES, MOCK_MISSION_PROPOSAL_DETAIL, ROUTES } from '@/constants';

const REJECT_FEEDBACK_BUTTON_STYLE = {
  '--button-border': 'var(--color-line-normal-normal)',
  borderWidth: '1.3px',
} as CSSProperties;

const REVISION_BUTTON_STYLE = {
  '--button-bg': 'var(--color-periwinkle-50)',
  '--button-border': 'var(--color-line-normal-normal)',
  borderWidth: '1.5px',
} as CSSProperties;

const ACCEPT_BUTTON_STYLE = {
  '--button-bg': 'var(--color-lavender-grey-900)',
  '--button-pressed-bg': 'var(--color-lavender-grey-950)',
  '--button-focused-bg': 'var(--color-lavender-grey-800)',
} as CSSProperties;

function MissionProposalDetailContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const parsedId = Number(searchParams.get('requestId'));
  const requestId = Number.isInteger(parsedId) && parsedId > 0 ? parsedId : 1;

  const proposal = { ...MOCK_MISSION_PROPOSAL_DETAIL, requestId };
  const copy = MISSION_PROPOSAL_MESSAGES.detail;

  function goToFeedback() {
    router.push(ROUTES.parent.missionProposalFeedback(proposal.requestId));
  }

  function handleAccept() {
    snackbar(copy.acceptSuccess, {
      message: true,
      position: 'bottom-center',
    });
    router.push(ROUTES.parent.verifyRequests);
  }

  return (
    <div className="bg-common-0 flex min-h-0 flex-1 flex-col">
      <header className="bg-common-0 pt-safe -mx-5 flex min-h-11 shrink-0 items-center px-5">
        <IconButton
          icon={ChevronLeft}
          label="뒤로가기"
          iconSize={16}
          className="-ml-3"
          onClick={() => router.back()}
        />
        <h1 className="text-heading-1 text-label-normal px-2 py-2 [font-feature-settings:'ss10']">
          {copy.pageTitle}
        </h1>
      </header>

      <div className="-mx-5 flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-5 pt-5 pb-10">
        <section className="flex flex-col items-center">
          <h2 className="text-heading-1 text-label-normal py-3 text-center [font-feature-settings:'ss10']">
            {proposal.title}
          </h2>
          <MarketPointBadge points={proposal.points} size="md" />
        </section>

        <section className="bg-space-indigo-50 flex flex-col gap-2 rounded-lg p-4">
          <div className="flex flex-col gap-1">
            <span className="text-space-indigo-600 py-0.5 [font-feature-settings:'ss10'] text-[14px] leading-[1.429] font-medium tracking-[0.028px]">
              {proposal.dDayLabel}
            </span>
            <h3 className="text-body-1-normal text-label-neutral [font-feature-settings:'ss10'] tracking-[-0.352px]">
              {proposal.title}
            </h3>
            <p className="text-body-1-reading text-label-neutral [font-feature-settings:'ss10'] leading-[1.5] text-pretty whitespace-pre-line">
              {proposal.description}
            </p>
          </div>
          <p className="text-label-2 text-label-alternative [font-feature-settings:'ss10']">
            {proposal.caption}
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <h3 className="text-headline-1-normal text-label-normal">
            {copy.childMessageSectionTitle}
          </h3>
          <div className="bg-neutral-5 flex items-center gap-2.5 rounded-md px-4 py-4">
            <span className="text-body-1-normal text-label-neutral shrink-0 [font-feature-settings:'ss10'] tracking-[-0.352px]">
              {proposal.childName}
            </span>
            <span aria-hidden className="bg-line-solid-normal h-5 w-[1.5px] shrink-0" />
            <p className="text-body-1-reading text-label-neutral [font-feature-settings:'ss10'] leading-[1.5] text-pretty">
              {proposal.childMessage}
            </p>
          </div>
        </section>

        <Button
          size="medium"
          variant="neutral"
          appearance="outlined"
          width="100%"
          style={REJECT_FEEDBACK_BUTTON_STYLE}
          onClick={goToFeedback}
        >
          {copy.rejectFeedbackAction}
        </Button>
      </div>

      <div className="relative z-10 -mx-5 -mt-10 flex shrink-0 flex-col gap-5 bg-[linear-gradient(180deg,rgba(252,252,252,0)_0%,var(--color-static-white)_19%)] px-5 pt-10 pb-[calc(20px+env(safe-area-inset-bottom,0px))]">
        <Button
          size="large"
          variant="primary"
          appearance="outlined"
          width="100%"
          style={REVISION_BUTTON_STYLE}
          onClick={goToFeedback}
        >
          {copy.requestRevisionAction}
        </Button>
        <Button
          size="large"
          variant="neutral"
          appearance="filled"
          width="100%"
          style={ACCEPT_BUTTON_STYLE}
          onClick={handleAccept}
        >
          {copy.acceptAction}
        </Button>
      </div>
    </div>
  );
}

export default function ParentMissionProposalDetailPage() {
  return (
    <Suspense fallback={<p className="py-8">{MISSION_PROPOSAL_MESSAGES.detail.loading}</p>}>
      <MissionProposalDetailContent />
    </Suspense>
  );
}
