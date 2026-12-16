'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, type CSSProperties } from 'react';
import {
  Button,
  ChevronLeft,
  Empty,
  IconButton,
  MarketKebabMenu,
  MarketPointBadge,
  snackbar,
} from '@/components';
import { MISSION_DETAIL_MESSAGES, ROUTES } from '@/constants';
import {
  formatMissionDDay,
  formatShortDate,
  parseMissionError,
  useGetMissionDetail,
} from '@/service/mission';
import { useOverlayStore } from '@/store/useOverlayStore';

const CHAT_BUTTON_STYLE = {
  '--button-bg': 'var(--color-secondary-rest)',
  '--button-text': 'var(--color-static-white)',
  '--button-pressed-bg': 'var(--color-secondary-pressed)',
  '--button-pressed-text': 'var(--color-static-white)',
  '--button-focused-bg': 'var(--color-secondary-focused)',
  '--button-focused-text': 'var(--color-static-white)',
} as CSSProperties;

function ParentMissionDetailContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { openOverlay } = useOverlayStore();

  const parsedId = Number(searchParams.get('missionId'));
  const missionId = Number.isInteger(parsedId) && parsedId > 0 ? parsedId : null;

  const { data: mission, isPending, isError, error, refetch } = useGetMissionDetail(missionId);
  const copy = MISSION_DETAIL_MESSAGES;

  function handleDeleteClick() {
    openOverlay({
      type: 'confirm-dialog',
      title: copy.deleteModal.title,
      description: copy.deleteModal.description,
      secondaryLabel: copy.deleteModal.cancelLabel,
      primaryLabel: copy.deleteModal.confirmLabel,
      primaryAppearance: 'filled',
      onPrimary: () => {
        snackbar('미션 삭제 API가 아직 준비 중이에요.', {
          message: false,
          position: 'bottom-center',
        });
      },
    });
  }

  if (missionId === null) {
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
            title="유효하지 않은 미션이에요."
            description="홈에서 미션을 다시 선택해 주세요."
            actionLabel="홈으로 돌아가기"
            onAction={() => router.replace(ROUTES.parent.home)}
          />
        </div>
      </div>
    );
  }

  if (isPending) {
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
        <div className="text-label-alternative flex flex-1 items-center justify-center text-sm">
          미션 정보를 불러오는 중이에요.
        </div>
      </div>
    );
  }

  if (isError || !mission) {
    const { message } = parseMissionError(error);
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
            title="미션을 불러오지 못했어요."
            description={message}
            actionLabel="다시 시도"
            onAction={() => void refetch()}
          />
        </div>
      </div>
    );
  }

  const dDayBadge = formatMissionDDay(mission.endDate);
  const periodCaption = `${formatShortDate(mission.startDate)} ~ ${formatShortDate(mission.endDate)} · 담당 자녀 ${mission.assignedChild.nickname}`;

  return (
    <div className="bg-common-0 flex min-h-0 flex-1 flex-col">
      <header className="bg-common-0 pt-safe -mx-5 flex min-h-11 shrink-0 items-center justify-between px-5">
        <div className="flex items-center">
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
        </div>

        <MarketKebabMenu
          label="미션 메뉴"
          items={[
            {
              id: 'edit',
              label: copy.menuEdit,
              onSelect: () => router.push(ROUTES.parent.missionEdit(mission.missionId)),
            },
            {
              id: 'delete',
              label: copy.menuDelete,
              onSelect: handleDeleteClick,
            },
          ]}
        />
      </header>

      <div className="-mx-5 flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-5 pt-5 pb-14">
        <section className="flex flex-col items-center gap-1">
          <h2 className="text-heading-1 text-label-normal py-2 text-center [font-feature-settings:'ss10']">
            {mission.title}
          </h2>
          <MarketPointBadge points={mission.rewardPoint} size="md" />
        </section>

        <section className="bg-space-indigo-50 flex flex-col gap-2 rounded-lg p-4">
          <div className="flex flex-col gap-1">
            <span className="text-space-indigo-600 py-0.5 [font-feature-settings:'ss10'] text-[14px] leading-[1.429] font-medium tracking-[0.028px]">
              {dDayBadge}
            </span>
            <h3 className="text-body-1-normal text-label-neutral [font-feature-settings:'ss10'] tracking-[-0.352px]">
              {mission.title}
            </h3>
            {mission.content && (
              <p className="text-body-1-reading text-label-neutral [font-feature-settings:'ss10'] leading-[1.5] text-pretty whitespace-pre-line">
                {mission.content}
              </p>
            )}
          </div>
          <p className="text-label-2 text-label-alternative [font-feature-settings:'ss10']">
            {periodCaption}
          </p>
        </section>

        <section className="bg-space-indigo-100 flex flex-col gap-2 rounded-lg p-4">
          <h3 className="text-body-1-normal text-label-neutral [font-feature-settings:'ss10'] tracking-[-0.352px]">
            {copy.completionCriteriaTitle}
          </h3>
          <p className="text-body-1-reading text-label-neutral [font-feature-settings:'ss10'] leading-[1.5] text-pretty">
            {copy.completionCriteriaDescription}
          </p>
        </section>
      </div>

      <div className="relative z-10 -mx-5 -mt-10 flex shrink-0 flex-col bg-[linear-gradient(180deg,rgba(252,252,252,0)_0%,var(--color-static-white)_19%)] px-5 pt-10 pb-[calc(20px+env(safe-area-inset-bottom,0px))]">
        <Button
          size="large"
          variant="neutral"
          appearance="filled"
          width="100%"
          style={CHAT_BUTTON_STYLE}
          onClick={() =>
            router.push(
              ROUTES.parent.missionChat({
                missionId: mission.missionId,
                mode:
                  mission.status === 'PROPOSED' || mission.status === 'PROPOSAL_REJECTED'
                    ? 'proposal'
                    : 'verify',
              }),
            )
          }
        >
          {copy.chatAction}
        </Button>
      </div>
    </div>
  );
}

export default function ParentMissionDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="bg-common-0 text-label-alternative flex min-h-0 flex-1 items-center justify-center text-sm">
          미션 정보를 불러오는 중이에요.
        </div>
      }
    >
      <ParentMissionDetailContent />
    </Suspense>
  );
}
