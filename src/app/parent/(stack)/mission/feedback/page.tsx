'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useState, type CSSProperties } from 'react';
import { Button, ChevronLeft, IconButton, MissionTitle, snackbar } from '@/components';
import TextArea from '@/components/common/text/TextArea';
import { MISSION_PROPOSAL_MESSAGES, MOCK_MISSION_PROPOSAL_DETAIL, ROUTES } from '@/constants';
import type { ProposalFeedbackAction } from '@/types/mission/types';

const REVISION_BUTTON_STYLE = {
  '--button-bg': 'var(--color-primary-subtle)',
  '--button-text': 'var(--color-primary-normal)',
  '--button-border': 'var(--color-periwinkle-400)',
  borderWidth: '1.5px',
} as CSSProperties;

const REJECT_BUTTON_STYLE = {
  '--button-bg': 'var(--color-lavender-grey-900)',
  '--button-pressed-bg': 'var(--color-lavender-grey-950)',
  '--button-focused-bg': 'var(--color-lavender-grey-800)',
} as CSSProperties;

function MissionProposalFeedbackContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const parsedId = Number(searchParams.get('requestId'));
  const requestId = Number.isInteger(parsedId) && parsedId > 0 ? parsedId : 1;

  const proposal = { ...MOCK_MISSION_PROPOSAL_DETAIL, requestId };
  const copy = MISSION_PROPOSAL_MESSAGES.feedback;

  const [feedback, setFeedback] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  function submitFeedback(action: ProposalFeedbackAction) {
    const trimmed = feedback.trim();
    if (trimmed.length === 0) {
      setErrorMessage(action === 'REJECT' ? copy.rejectRequiredError : copy.revisionRequiredError);
      return;
    }

    setErrorMessage(null);
    snackbar(action === 'REJECT' ? copy.rejectSuccess : copy.requestRevisionSuccess, {
      message: true,
      position: 'bottom-center',
    });
    router.push(ROUTES.parent.verifyRequests);
  }

  return (
    <div className="bg-static-white flex min-h-0 flex-1 flex-col">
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
        <section className="flex flex-col gap-2">
          <MissionTitle title={copy.title} />
          <p className="text-label-1-normal text-label-alternative [font-feature-settings:'ss10'] font-medium tracking-[0.028px]">
            {copy.description}
          </p>
        </section>

        <section className="bg-neutral-5 flex flex-col gap-2 rounded-lg p-4">
          <h2 className="text-headline-1-normal text-label-normal">{copy.panelTitle}</h2>
          <p className="text-body-1-normal text-label-alternative [font-feature-settings:'ss10'] tracking-[-0.352px]">
            {proposal.points.toLocaleString()}P · {proposal.dDayLabel}
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <label
            htmlFor="proposal-feedback-textarea"
            className="text-body-1-normal text-label-normal [font-feature-settings:'ss10'] tracking-[-0.352px]"
          >
            {copy.fieldLabel}
          </label>
          <TextArea
            id="proposal-feedback-textarea"
            value={feedback}
            onChange={(event) => {
              setFeedback(event.target.value);
              if (errorMessage) setErrorMessage(null);
            }}
            placeholder={copy.placeholder}
            height={140}
            maxLength={copy.maxLength}
            actionLabel={copy.clearAction}
            actionDisabled={feedback.length === 0}
            onAction={() => {
              setFeedback('');
              setErrorMessage(null);
            }}
            status={errorMessage ? 'negative' : 'normal'}
            helperText={errorMessage ?? copy.helperText}
          />
        </section>
      </div>

      <div className="relative z-10 -mx-5 -mt-10 flex shrink-0 flex-col gap-5 bg-[linear-gradient(180deg,rgba(252,252,252,0)_0%,var(--color-static-white)_19%)] px-5 pt-10 pb-[calc(20px+env(safe-area-inset-bottom,0px))]">
        <Button
          size="large"
          variant="primary"
          appearance="outlined"
          width="100%"
          style={REVISION_BUTTON_STYLE}
          onClick={() => submitFeedback('REQUEST_REVISION')}
        >
          {copy.requestRevisionAction}
        </Button>
        <Button
          size="large"
          variant="neutral"
          appearance="filled"
          width="100%"
          style={REJECT_BUTTON_STYLE}
          onClick={() => submitFeedback('REJECT')}
        >
          {copy.rejectAction}
        </Button>
      </div>
    </div>
  );
}

export default function ParentMissionProposalFeedbackPage() {
  return (
    <Suspense fallback={<p className="py-8">{MISSION_PROPOSAL_MESSAGES.feedback.loading}</p>}>
      <MissionProposalFeedbackContent />
    </Suspense>
  );
}
