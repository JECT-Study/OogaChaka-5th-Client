'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, type CSSProperties } from 'react';
import { Button, ChevronLeft, Empty, IconButton, MarketPointBadge, snackbar } from '@/components';
import { MISSION_PROPOSAL_MESSAGES, ROUTES } from '@/constants';
import {
  formatMissionDDay,
  formatShortDate,
  parseMissionError,
  useDecideRegistration,
  useGetMissionDetail,
} from '@/service/mission';
import { useOverlayStore } from '@/store/useOverlayStore';

const REJECT_BUTTON_STYLE = {
  '--button-bg': 'var(--color-periwinkle-50)',
  '--button-text': 'var(--color-primary-strong)',
  '--button-border': 'var(--color-line-normal-normal)',
  '--button-pressed-bg': 'var(--color-periwinkle-100)',
  '--button-pressed-text': 'var(--color-primary-strong)',
  '--button-pressed-border': 'var(--color-line-normal-normal)',
  '--button-focused-bg': 'var(--color-periwinkle-100)',
  '--button-focused-text': 'var(--color-primary-normal)',
  '--button-focused-border': 'var(--color-line-solid-primary)',
  borderWidth: '1.5px',
} as CSSProperties;

const APPROVE_BUTTON_STYLE = {
  '--button-bg': 'var(--color-secondary-rest)',
  '--button-text': 'var(--color-static-white)',
  '--button-pressed-bg': 'var(--color-secondary-pressed)',
  '--button-pressed-text': 'var(--color-static-white)',
  '--button-focused-bg': 'var(--color-secondary-focused)',
  '--button-focused-text': 'var(--color-static-white)',
} as CSSProperties;

function MissionProposalDetailContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { openOverlay } = useOverlayStore();

  const parsedId = Number(searchParams.get('requestId'));
  const requestId = Number.isInteger(parsedId) && parsedId > 0 ? parsedId : null;

  const { data: proposal, isPending, isError, error, refetch } = useGetMissionDetail(requestId);
  const copy = MISSION_PROPOSAL_MESSAGES.detail;

  const decideRegistration = useDecideRegistration({
    onSuccess: () => {
      snackbar(copy.acceptSuccess, {
        message: true,
        position: 'bottom-center',
      });
      router.replace(ROUTES.parent.verify);
    },
  });

  if (requestId === null) {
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
        <div className="flex flex-1 items-center justify-center">
          <Empty
            title="유효하지 않은 미션 제안이에요."
            description="목록에서 미션을 다시 선택해 주세요."
            actionLabel="목록으로 돌아가기"
            onAction={() => router.replace(ROUTES.parent.verify)}
          />
        </div>
      </div>
    );
  }

  if (isPending) {
    return (
      <div className="bg-common-0 text-label-alternative flex min-h-0 flex-1 items-center justify-center text-sm">
        {copy.loading}
      </div>
    );
  }

  if (isError || !proposal) {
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
        <div role="alert" className="flex flex-1 items-center justify-center">
          <Empty
            title="미션 제안을 불러오지 못했어요."
            description={parseMissionError(error).message}
            actionLabel="다시 시도"
            onAction={() => void refetch()}
          />
        </div>
      </div>
    );
  }

  const canDecide = proposal.status === 'PROPOSED';
  const dDayLabel = formatMissionDDay(proposal.endDate);
  const periodCaption = `${formatShortDate(proposal.startDate)} ~ ${formatShortDate(proposal.endDate)} · ${proposal.assignedChild.nickname}`;

  function goToFeedback() {
    router.push(ROUTES.parent.missionProposalFeedback(proposal!.missionId));
  }

  function handleApproveClick() {
    if (!canDecide || decideRegistration.isPending) return;
    openOverlay({
      type: 'confirm-dialog',
      title: copy.approveModal.title,
      description: copy.approveModal.description,
      secondaryLabel: copy.approveModal.cancelLabel,
      primaryLabel: copy.approveModal.confirmLabel,
      primaryAppearance: 'filled',
      onPrimary: () => {
        decideRegistration.mutate({ missionId: proposal!.missionId, approved: true });
      },
    });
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

      <div className="-mx-5 flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-5 pt-5 pb-14">
        <section className="flex flex-col items-center">
          <h2 className="text-heading-1 text-label-normal py-3 text-center [font-feature-settings:'ss10']">
            {proposal.title}
          </h2>
          <MarketPointBadge points={proposal.rewardPoint} size="md" />
        </section>

        <section className="bg-space-indigo-50 flex flex-col gap-2 rounded-lg p-4">
          <div className="flex flex-col gap-1">
            <span className="text-space-indigo-600 py-0.5 [font-feature-settings:'ss10'] text-[14px] leading-[1.429] font-medium tracking-[0.028px]">
              {dDayLabel}
            </span>
            <h3 className="text-body-1-normal text-label-neutral [font-feature-settings:'ss10'] tracking-[-0.352px]">
              {proposal.title}
            </h3>
            {proposal.content && (
              <p className="text-body-1-reading text-label-neutral [font-feature-settings:'ss10'] leading-[1.5] text-pretty whitespace-pre-line">
                {proposal.content}
              </p>
            )}
          </div>
          <p className="text-label-2 text-label-alternative [font-feature-settings:'ss10']">
            {periodCaption}
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <h3 className="text-headline-1-normal text-label-normal">
            {copy.childMessageSectionTitle}
          </h3>
          <div className="bg-neutral-5 flex items-center gap-2.5 rounded-md px-4 py-4">
            <span className="text-body-1-normal text-label-neutral shrink-0 [font-feature-settings:'ss10'] tracking-[-0.352px]">
              {proposal.assignedChild.nickname}
            </span>
            <span aria-hidden className="bg-line-solid-normal h-5 w-[1.5px] shrink-0" />
            <p className="text-body-1-reading text-label-neutral [font-feature-settings:'ss10'] leading-[1.5] text-pretty">
              {proposal.content || '자녀가 미션 등록을 요청했어요.'}
            </p>
          </div>
        </section>
      </div>

      <div className="relative z-10 -mx-5 -mt-10 flex shrink-0 flex-col gap-5 bg-[linear-gradient(180deg,rgba(252,252,252,0)_0%,var(--color-static-white)_19%)] px-5 pt-10 pb-[calc(20px+env(safe-area-inset-bottom,0px))]">
        <Button
          size="large"
          variant="primary"
          appearance="outlined"
          width="100%"
          disabled={!canDecide || decideRegistration.isPending}
          style={REJECT_BUTTON_STYLE}
          onClick={goToFeedback}
        >
          {copy.rejectAction}
        </Button>
        <Button
          size="large"
          variant="neutral"
          appearance="filled"
          width="100%"
          disabled={!canDecide || decideRegistration.isPending}
          style={APPROVE_BUTTON_STYLE}
          onClick={handleApproveClick}
        >
          {decideRegistration.isPending ? '승인 중...' : copy.approveAction}
        </Button>
      </div>
    </div>
  );
}

export default function MissionProposalDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="bg-common-0 text-label-alternative flex min-h-0 flex-1 items-center justify-center text-sm">
          {MISSION_PROPOSAL_MESSAGES.detail.loading}
        </div>
      }
    >
      <MissionProposalDetailContent />
    </Suspense>
  );
}
