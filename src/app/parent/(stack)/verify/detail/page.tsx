'use client';

import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, type CSSProperties } from 'react';
import { Button, ChevronLeft, Empty, IconButton, MissionTitle, snackbar } from '@/components';
import ThumbnailDefault from '@/components/Icon/ThumbnailDefault';
import { MISSION_VERIFY_DETAIL_MESSAGES, ROUTES } from '@/constants';
import { useProtectedImageUrl } from '@/hook/useProtectedImageUrl';
import {
  formatFullDotDate,
  parseMissionError,
  useDecideCompletion,
  useGetMissionDetail,
} from '@/service/mission';
import { useOverlayStore } from '@/store/useOverlayStore';

const RETRY_BUTTON_STYLE = {
  '--button-bg': 'var(--color-primary-subtle)',
  '--button-text': 'var(--color-primary-normal)',
  '--button-border': 'var(--color-line-solid-primary)',
  '--button-pressed-bg': 'var(--color-periwinkle-100)',
  '--button-pressed-text': 'var(--color-primary-normal)',
  '--button-pressed-border': 'var(--color-line-solid-primary)',
  '--button-focused-bg': 'var(--color-periwinkle-100)',
  '--button-focused-text': 'var(--color-primary-normal)',
  '--button-focused-border': 'var(--color-primary-normal)',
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

function ParentVerifyDetailContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { openOverlay } = useOverlayStore();

  const parsedId = Number(searchParams.get('verificationId'));
  const verificationId = Number.isInteger(parsedId) && parsedId > 0 ? parsedId : null;

  const { data: detail, isPending, isError, error, refetch } = useGetMissionDetail(verificationId);
  const resolvedPhotoUrl = useProtectedImageUrl(detail?.completionImageUrl);

  const copy = MISSION_VERIFY_DETAIL_MESSAGES;

  const decideCompletion = useDecideCompletion({
    onSuccess: (updated) => {
      snackbar(copy.approveSuccess, {
        message: true,
        position: 'bottom-center',
      });
      router.replace(ROUTES.parent.missionChat({ missionId: updated.missionId, mode: 'verify' }));
    },
  });

  if (verificationId === null) {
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
            title="유효하지 않은 인증 정보예요."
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
        인증 상세 정보를 불러오는 중이에요.
      </div>
    );
  }

  if (isError || !detail) {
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
            title="인증 상세 정보를 불러오지 못했어요."
            description={parseMissionError(error).message}
            actionLabel="다시 시도"
            onAction={() => void refetch()}
          />
        </div>
      </div>
    );
  }

  const canDecide = detail.status === 'VERIFICATION_REQUESTED';

  function handleApproveClick() {
    if (!canDecide || decideCompletion.isPending) return;
    openOverlay({
      type: 'confirm-dialog',
      title: copy.approveModal.title,
      description: copy.approveModal.description,
      secondaryLabel: copy.approveModal.cancelLabel,
      primaryLabel: copy.approveModal.confirmLabel,
      primaryAppearance: 'filled',
      onPrimary: () => {
        decideCompletion.mutate({ missionId: detail!.missionId, approved: true });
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
        <section className="flex flex-col gap-2">
          <MissionTitle title={copy.title} />
          <p className="text-label-1-reading text-label-alternative [font-feature-settings:'ss10']">
            {copy.description}
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-headline-1-normal text-label-normal">{copy.photoSectionTitle}</h2>
          <div className="bg-fill-alternative relative aspect-square w-full overflow-hidden rounded-lg">
            {resolvedPhotoUrl ? (
              <Image
                src={resolvedPhotoUrl}
                alt="미션 인증 사진"
                fill
                unoptimized
                sizes="(max-width: 375px) 100vw, 335px"
                className="object-cover"
              />
            ) : (
              <div className="flex size-full items-center justify-center">
                <ThumbnailDefault size={56} background="transparent" aria-hidden />
              </div>
            )}
          </div>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="text-headline-1-normal text-label-normal">{copy.dateSectionTitle}</h2>
          <p className="text-body-1-reading text-label-neutral [font-feature-settings:'ss10']">
            {formatFullDotDate(detail.completionRequestedAt ?? detail.endDate)}
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-headline-1-normal text-label-normal">{copy.messageSectionTitle}</h2>
          <div className="bg-neutral-5 flex items-center gap-2.5 rounded-md px-4 py-4">
            <span className="text-body-1-normal text-label-neutral shrink-0 [font-feature-settings:'ss10'] tracking-[-0.352px]">
              {detail.assignedChild.nickname}
            </span>
            <span aria-hidden className="bg-line-solid-normal h-5 w-[1.5px] shrink-0" />
            <p className="text-body-1-reading text-label-neutral [font-feature-settings:'ss10'] text-pretty">
              {detail.completionMessage || '전달된 메시지가 없어요.'}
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
          disabled={!canDecide || decideCompletion.isPending}
          style={RETRY_BUTTON_STYLE}
          onClick={() => router.push(ROUTES.parent.verifyRetry(detail.missionId))}
        >
          {copy.retryAction}
        </Button>
        <Button
          size="large"
          variant="neutral"
          appearance="filled"
          width="100%"
          disabled={!canDecide || decideCompletion.isPending}
          style={APPROVE_BUTTON_STYLE}
          onClick={handleApproveClick}
        >
          {decideCompletion.isPending ? '승인 중...' : copy.approveAction}
        </Button>
      </div>
    </div>
  );
}

export default function ParentVerifyDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="bg-common-0 text-label-alternative flex min-h-0 flex-1 items-center justify-center text-sm">
          인증 상세 정보를 불러오는 중이에요.
        </div>
      }
    >
      <ParentVerifyDetailContent />
    </Suspense>
  );
}
