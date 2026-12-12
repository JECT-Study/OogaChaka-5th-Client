'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useState, type CSSProperties, type FormEvent } from 'react';
import { Button, ChevronLeft, cx, IconButton, MissionTitle, snackbar } from '@/components';
import TextArea from '@/components/common/text/TextArea';
import { MISSION_PROPOSAL_MESSAGES, MOCK_MISSION_PROPOSAL_DETAIL, ROUTES } from '@/constants';
import type { ProposalFeedbackAction } from '@/types/mission/types';

const SUBMIT_BUTTON_STYLE = {
  '--button-bg': 'var(--color-secondary-rest)',
  '--button-text': 'var(--color-static-white)',
  '--button-pressed-bg': 'var(--color-secondary-pressed)',
  '--button-pressed-text': 'var(--color-static-white)',
  '--button-focused-bg': 'var(--color-secondary-focused)',
  '--button-focused-text': 'var(--color-static-white)',
} as CSSProperties;

function MissionProposalFeedbackContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const parsedId = Number(searchParams.get('requestId'));
  const requestId = Number.isInteger(parsedId) && parsedId > 0 ? parsedId : 1;

  const proposal = { ...MOCK_MISSION_PROPOSAL_DETAIL, requestId };
  const copy = MISSION_PROPOSAL_MESSAGES.feedback;

  const [action, setAction] = useState<ProposalFeedbackAction>('REQUEST_REVISION');
  const [feedback, setFeedback] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const isReject = action === 'REJECT';

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = feedback.trim();
    if (trimmed.length === 0) {
      setErrorMessage(isReject ? copy.rejectRequiredError : copy.revisionRequiredError);
      return;
    }

    setErrorMessage(null);
    // TODO: 미션 제안 피드백 API 연동 시 mutation 호출로 교체
    snackbar(isReject ? copy.rejectSuccess : copy.requestRevisionSuccess, {
      message: true,
      position: 'bottom-center',
    });
    router.replace(ROUTES.parent.verify);
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="bg-common-0 flex min-h-0 flex-1 flex-col">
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

      <div className="-mx-5 flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-5 pt-4 pb-14">
        <div
          role="tablist"
          aria-label="제안 피드백 유형"
          className="bg-background-normal-normal grid grid-cols-2 gap-2 rounded-sm p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={!isReject}
            onClick={() => {
              setAction('REQUEST_REVISION');
              setErrorMessage(null);
            }}
            className={cx(
              "text-body-1-normal flex h-10 cursor-pointer items-center justify-center rounded-sm border-[1.3px] [font-feature-settings:'ss10'] tracking-[-0.352px] transition-colors [-webkit-tap-highlight-color:transparent] focus:outline-none",
              !isReject
                ? 'bg-static-white border-line-normal-normal text-label-normal'
                : 'text-label-neutral border-transparent bg-transparent',
            )}
          >
            {copy.tabs.revision}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={isReject}
            onClick={() => {
              setAction('REJECT');
              setErrorMessage(null);
            }}
            className={cx(
              "text-body-1-normal flex h-10 cursor-pointer items-center justify-center rounded-sm border-[1.3px] [font-feature-settings:'ss10'] tracking-[-0.352px] transition-colors [-webkit-tap-highlight-color:transparent] focus:outline-none",
              isReject
                ? 'bg-static-white border-line-normal-normal text-label-normal'
                : 'text-label-neutral border-transparent bg-transparent',
            )}
          >
            {copy.tabs.reject}
          </button>
        </div>

        <section className="flex flex-col gap-2">
          <MissionTitle title={isReject ? copy.rejectTitle : copy.revisionTitle} />
          <p className="text-label-1-reading text-label-alternative [font-feature-settings:'ss10']">
            {isReject ? copy.rejectDescription : copy.revisionDescription}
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
            className="text-headline-1-normal text-label-normal"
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

      <div className="relative z-10 -mx-5 -mt-10 flex shrink-0 flex-col bg-[linear-gradient(180deg,rgba(252,252,252,0)_0%,var(--color-static-white)_19%)] px-5 pt-10 pb-[calc(20px+env(safe-area-inset-bottom,0px))]">
        <Button
          type="submit"
          size="large"
          variant="neutral"
          appearance="filled"
          width="100%"
          style={SUBMIT_BUTTON_STYLE}
        >
          {copy.submitAction}
        </Button>
      </div>
    </form>
  );
}

export default function MissionProposalFeedbackPage() {
  return (
    <Suspense
      fallback={
        <div className="bg-common-0 text-label-alternative flex min-h-0 flex-1 items-center justify-center text-sm">
          {MISSION_PROPOSAL_MESSAGES.feedback.loading}
        </div>
      }
    >
      <MissionProposalFeedbackContent />
    </Suspense>
  );
}
