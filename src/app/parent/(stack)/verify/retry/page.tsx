'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useState, type CSSProperties, type FormEvent } from 'react';
import { Button, ChevronLeft, Empty, IconButton, MissionTitle, snackbar } from '@/components';
import TextArea from '@/components/common/text/TextArea';
import { MISSION_VERIFY_RETRY_MESSAGES, ROUTES } from '@/constants';
import {
  formatMissionDDay,
  parseMissionError,
  useDecideCompletion,
  useGetMissionDetail,
} from '@/service/mission';

const SUBMIT_BUTTON_STYLE = {
  '--button-bg': 'var(--color-secondary-rest)',
  '--button-text': 'var(--color-static-white)',
  '--button-pressed-bg': 'var(--color-secondary-pressed)',
  '--button-pressed-text': 'var(--color-static-white)',
  '--button-focused-bg': 'var(--color-secondary-focused)',
  '--button-focused-text': 'var(--color-static-white)',
} as CSSProperties;

function ParentVerifyRetryContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const parsedId = Number(searchParams.get('verificationId'));
  const verificationId = Number.isInteger(parsedId) && parsedId > 0 ? parsedId : null;

  const { data: detail, isPending, isError, error, refetch } = useGetMissionDetail(verificationId);
  const copy = MISSION_VERIFY_RETRY_MESSAGES;

  const [reason, setReason] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const decideCompletion = useDecideCompletion({
    onSuccess: (updated) => {
      snackbar(copy.submitSuccess, {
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
            title="유효하지 않은 미션이에요."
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
        재도전 요청 화면을 불러오는 중이에요.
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
            title="미션 정보를 불러오지 못했어요."
            description={parseMissionError(error).message}
            actionLabel="다시 시도"
            onAction={() => void refetch()}
          />
        </div>
      </div>
    );
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = reason.trim();
    if (trimmed.length === 0) {
      setErrorMessage(copy.requiredError);
      return;
    }

    setErrorMessage(null);
    decideCompletion.mutate({
      missionId: detail!.missionId,
      approved: false,
      message: trimmed,
    });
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

      <div className="-mx-5 flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-5 pt-5 pb-14">
        <section className="flex flex-col gap-2">
          <MissionTitle title={copy.title} />
          <p className="text-label-1-reading text-label-alternative [font-feature-settings:'ss10']">
            {copy.description}
          </p>
        </section>

        <section className="bg-neutral-5 flex flex-col gap-2 rounded-lg p-4">
          <h2 className="text-headline-1-normal text-label-normal">{detail.title}</h2>
          <p className="text-body-1-normal text-label-alternative [font-feature-settings:'ss10'] tracking-[-0.352px]">
            {detail.rewardPoint.toLocaleString()}P · {formatMissionDDay(detail.endDate)}
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <label htmlFor="verify-retry-reason" className="text-headline-1-normal text-label-normal">
            {copy.fieldLabel}
          </label>
          <TextArea
            id="verify-retry-reason"
            value={reason}
            onChange={(event) => {
              setReason(event.target.value);
              if (errorMessage) setErrorMessage(null);
            }}
            placeholder={copy.placeholder}
            height={140}
            maxLength={255}
            actionLabel={copy.clearAction}
            actionDisabled={reason.length === 0}
            onAction={() => {
              setReason('');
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
          disabled={decideCompletion.isPending}
          style={SUBMIT_BUTTON_STYLE}
        >
          {decideCompletion.isPending ? '전송 중...' : copy.submitAction}
        </Button>
      </div>
    </form>
  );
}

export default function ParentVerifyRetryPage() {
  return (
    <Suspense
      fallback={
        <div className="bg-common-0 text-label-alternative flex min-h-0 flex-1 items-center justify-center text-sm">
          재도전 요청 화면을 불러오는 중이에요.
        </div>
      }
    >
      <ParentVerifyRetryContent />
    </Suspense>
  );
}
