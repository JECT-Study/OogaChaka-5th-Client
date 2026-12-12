'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, type CSSProperties } from 'react';
import {
  Button,
  ChevronLeft,
  IconButton,
  MarketKebabMenu,
  MarketPointBadge,
  snackbar,
} from '@/components';
import { MISSION_DETAIL_MESSAGES, MOCK_PARENT_HOME_MISSIONS, ROUTES } from '@/constants';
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
  const missionId = Number.isInteger(parsedId) && parsedId > 0 ? parsedId : 1;

  const mission =
    MOCK_PARENT_HOME_MISSIONS.find((item) => item.missionId === missionId) ??
    MOCK_PARENT_HOME_MISSIONS[0];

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
        // TODO: 미션 삭제 API 연동 시 mutation 호출로 교체
        snackbar(copy.deleteSuccess, {
          message: true,
          position: 'bottom-center',
        });
        router.replace(ROUTES.parent.home);
      },
    });
  }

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
              onSelect: () => router.push(ROUTES.parent.missionEdit(missionId)),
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
          <MarketPointBadge points={400} size="md" />
        </section>

        <section className="bg-space-indigo-50 flex flex-col gap-2 rounded-lg p-4">
          <div className="flex flex-col gap-1">
            <span className="text-space-indigo-600 py-0.5 [font-feature-settings:'ss10'] text-[14px] leading-[1.429] font-medium tracking-[0.028px]">
              {mission.badge}
            </span>
            <h3 className="text-body-1-normal text-label-neutral [font-feature-settings:'ss10'] tracking-[-0.352px]">
              {mission.title}
            </h3>
            <p className="text-body-1-reading text-label-neutral [font-feature-settings:'ss10'] leading-[1.5] text-pretty whitespace-pre-line">
              {mission.description}
            </p>
          </div>
          <p className="text-label-2 text-label-alternative [font-feature-settings:'ss10']">
            {mission.caption}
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
          onClick={() => router.push(ROUTES.parent.missionChat({ missionId, mode: 'verify' }))}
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
