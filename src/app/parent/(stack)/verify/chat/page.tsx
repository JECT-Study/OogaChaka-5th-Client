'use client';

import dayjs from 'dayjs';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useRef, useState, type FormEvent } from 'react';
import { ChevronLeft, ChevronRight, cx, Empty, IconButton, snackbar } from '@/components';
import ThumbnailDefault from '@/components/Icon/ThumbnailDefault';
import { MISSION_CHAT_ROOM_MESSAGES, MOCK_CHILD_GROWTH, ROUTES } from '@/constants';
import { useProtectedImageUrl } from '@/hook/useProtectedImageUrl';
import {
  formatKoreanDateSeparator,
  formatKoreanTime,
  formatShortDate,
  parseMissionError,
  useDecideCompletion,
  useDecideRegistration,
  useGetMissionDetail,
  useGetMissionHistories,
} from '@/service/mission';
import { useOverlayStore } from '@/store/useOverlayStore';

interface SentMessage {
  id: string;
  text: string;
  timestamp: string;
}

function ParentMissionChatContent() {
  const searchParams = useSearchParams();

  const missionIdParam = Number(searchParams.get('missionId'));
  const chatRoomIdParam = Number(searchParams.get('chatRoomId'));
  const modeParam = searchParams.get('mode');

  const missionId =
    Number.isInteger(missionIdParam) && missionIdParam > 0
      ? missionIdParam
      : Number.isInteger(chatRoomIdParam) && chatRoomIdParam > 0
        ? chatRoomIdParam
        : null;

  const initialMode: 'verify' | 'proposal' = modeParam === 'proposal' ? 'proposal' : 'verify';

  return (
    <ParentMissionChatRoom
      key={`${missionId ?? 'none'}-${initialMode}`}
      missionId={missionId}
      initialMode={initialMode}
    />
  );
}

interface IParentMissionChatRoomProps {
  missionId: number | null;
  initialMode: 'verify' | 'proposal';
}

function ParentMissionChatRoom({ missionId, initialMode }: IParentMissionChatRoomProps) {
  const router = useRouter();
  const { openOverlay } = useOverlayStore();
  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  const {
    data: detail,
    isPending: isDetailPending,
    isError: isDetailError,
    error: detailError,
    refetch: refetchDetail,
  } = useGetMissionDetail(missionId);
  const { data: histories } = useGetMissionHistories(missionId);
  const resolvedPhotoUrl = useProtectedImageUrl(detail?.completionImageUrl);

  const copy = MISSION_CHAT_ROOM_MESSAGES;
  const [draft, setDraft] = useState('');
  const [sentMessages, setSentMessages] = useState<SentMessage[]>([]);

  const mode: 'verify' | 'proposal' =
    detail && (detail.status === 'PROPOSED' || detail.status === 'PROPOSAL_REJECTED')
      ? 'proposal'
      : initialMode;

  const decideRegistration = useDecideRegistration({
    onSuccess: () => {
      snackbar(copy.proposalApproveSuccess, {
        message: true,
        position: 'bottom-center',
      });
      requestAnimationFrame(() => {
        scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      });
    },
  });

  const decideCompletion = useDecideCompletion({
    onSuccess: () => {
      snackbar(copy.approveSuccess, {
        message: true,
        position: 'bottom-center',
      });
      requestAnimationFrame(() => {
        scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      });
    },
  });

  const isDeciding = decideRegistration.isPending || decideCompletion.isPending;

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
            title="유효하지 않은 미션 채팅이에요."
            description="목록에서 미션을 다시 선택해 주세요."
            actionLabel="목록으로 돌아가기"
            onAction={() => router.replace(ROUTES.parent.verify)}
          />
        </div>
      </div>
    );
  }

  if (isDetailPending) {
    return (
      <div className="bg-common-0 text-label-alternative flex min-h-0 flex-1 items-center justify-center text-sm">
        미션 채팅을 불러오는 중이에요.
      </div>
    );
  }

  if (isDetailError || !detail) {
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
            title="미션 채팅을 불러오지 못했어요."
            description={parseMissionError(detailError).message}
            actionLabel="다시 시도"
            onAction={() => void refetchDetail()}
          />
        </div>
      </div>
    );
  }

  const approved =
    mode === 'proposal'
      ? detail.status !== 'PROPOSED' && detail.status !== 'PROPOSAL_REJECTED'
      : detail.status === 'COMPLETED';
  const canApprove =
    mode === 'proposal' ? detail.status === 'PROPOSED' : detail.status === 'VERIFICATION_REQUESTED';
  // 자녀가 아직 인증을 보내지 않은 진행 중 미션
  const awaitingVerification = mode === 'verify' && detail.status === 'TODO';

  const childName = detail.assignedChild.nickname || MOCK_CHILD_GROWTH.childName;
  const dueDateLabel = `${formatShortDate(detail.endDate)}까지`;
  const contextTitle = detail.title;
  const contextDescription =
    detail.content || `${detail.rewardPoint.toLocaleString()}P · ${dueDateLabel}`;

  const latestChildHistory = [...(histories ?? [])]
    .reverse()
    .find((entry) => entry.actor.familyRole === 'CHILD' && entry.message);
  // 제안 미션은 자녀가 쓴 내용이라 미션 내용을 자녀 말풍선으로 보여 준다.
  const childBubbleMessage =
    detail.completionMessage ??
    latestChildHistory?.message ??
    (mode === 'proposal' ? detail.content : null);

  // 부모가 만든 미션은 등록 내용을 부모(내) 말풍선으로 보여 준다.
  const createdHistory = histories?.find((entry) => entry.actionType === 'CREATED');
  const parentCreatedMessage =
    mode === 'verify' && detail.createdBy.familyRole === 'PARENT'
      ? detail.content || detail.title
      : null;
  const parentCreatedTime = createdHistory ? formatKoreanTime(createdHistory.createdAt) : '';
  const childBubbleTimestamp = detail.completionRequestedAt
    ? formatKoreanTime(detail.completionRequestedAt)
    : latestChildHistory
      ? formatKoreanTime(latestChildHistory.createdAt)
      : '';
  const dateSeparator = formatKoreanDateSeparator(
    detail.completionRequestedAt ?? histories?.[0]?.createdAt ?? detail.startDate,
  );
  const parentHistories = (histories ?? []).filter(
    (entry) => entry.actor.familyRole === 'PARENT' && entry.message,
  );

  function handleContextCardClick() {
    if (mode === 'proposal') {
      router.push(ROUTES.parent.missionProposalDetail(detail!.missionId));
      return;
    }
    router.push(ROUTES.parent.missionDetail(detail!.missionId));
  }

  function handleFeedbackClick() {
    if (mode === 'proposal') {
      router.push(ROUTES.parent.missionProposalFeedback(detail!.missionId));
      return;
    }
    router.push(ROUTES.parent.verifyRetry(detail!.missionId));
  }

  function handleApproveClick() {
    if (!canApprove || isDeciding) return;

    const modalCopy = mode === 'proposal' ? copy.proposalApproveModal : copy.approveModal;

    openOverlay({
      type: 'confirm-dialog',
      title: modalCopy.title,
      description: modalCopy.description,
      secondaryLabel: modalCopy.cancelLabel,
      primaryLabel: modalCopy.confirmLabel,
      primaryAppearance: 'filled',
      onPrimary: () => {
        if (mode === 'proposal') {
          decideRegistration.mutate({ missionId: detail!.missionId, approved: true });
        } else {
          decideCompletion.mutate({ missionId: detail!.missionId, approved: true });
        }
      },
    });
  }

  function handleSendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;

    setSentMessages((prev) => [
      ...prev,
      {
        id: `msg-${Date.now()}`,
        text: trimmed,
        timestamp: formatKoreanTime(dayjs()),
      },
    ]);
    setDraft('');
    requestAnimationFrame(() => {
      scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  return (
    <div className="bg-common-0 flex min-h-0 flex-1 flex-col">
      <header className="bg-common-0 pt-safe -mx-5 flex shrink-0 flex-col gap-1 px-5 pb-5">
        <div className="flex min-h-11 items-center justify-between">
          <IconButton
            icon={ChevronLeft}
            label="뒤로가기"
            iconSize={16}
            className="-ml-3"
            onClick={() => router.back()}
          />
          <h1 className="text-heading-1 text-label-normal [font-feature-settings:'ss10']">
            {copy.pageTitle}
          </h1>
          <span aria-hidden className="w-6 shrink-0" />
        </div>

        <div className="flex items-center justify-center gap-3">
          <span className="text-label-1-reading text-label-alternative [font-feature-settings:'ss10']">
            {dueDateLabel}
          </span>
          <span
            className={cx(
              "text-label-1-normal inline-flex items-center justify-center rounded-[6px] px-[7px] py-1 [font-feature-settings:'ss10'] whitespace-nowrap",
              approved
                ? 'bg-status-background-positive text-status-foreground-positive'
                : 'bg-status-background-warning text-status-foreground-warning',
            )}
          >
            {approved
              ? copy.statusApproved
              : awaitingVerification
                ? copy.statusInProgress
                : copy.statusPending}
          </span>
        </div>
      </header>

      <div className="bg-background-normal-alternative -mx-5 flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-5 py-4">
        <button
          type="button"
          onClick={handleContextCardClick}
          className="bg-static-white shadow-ds-medium active:bg-neutral-5 flex w-full shrink-0 cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-3 text-left transition-colors"
        >
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <div className="bg-neutral-5 flex size-[68px] shrink-0 items-center justify-center overflow-hidden rounded-md">
              <ThumbnailDefault size={44} background="transparent" aria-hidden />
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <p className="text-headline-1-normal text-label-normal truncate">{contextTitle}</p>
              <p className="text-body-1-reading text-label-alternative truncate [font-feature-settings:'ss10']">
                {contextDescription}
              </p>
            </div>
          </div>
          <span className="flex size-6 shrink-0 items-center justify-center">
            <ChevronRight size={14} color="var(--color-label-assistive)" aria-hidden />
          </span>
        </button>

        {dateSeparator && (
          <div className="flex w-full shrink-0 items-center justify-center gap-2 py-1">
            <span aria-hidden className="bg-line-normal-normal h-px flex-1" />
            <span className="text-label-1-reading text-label-assistive [font-feature-settings:'ss10'] whitespace-nowrap">
              {dateSeparator}
            </span>
            <span aria-hidden className="bg-line-normal-normal h-px flex-1" />
          </div>
        )}

        {parentCreatedMessage && (
          <div className="flex w-full flex-col items-end gap-2">
            <div className="bg-primary-subtle max-w-[80%] rounded-tl-[16px] rounded-br-[16px] rounded-bl-[16px] px-4 py-2.5">
              <p className="text-body-1-reading text-label-normal [font-feature-settings:'ss10'] break-words">
                {parentCreatedMessage}
              </p>
            </div>
            {parentCreatedTime && (
              <time className="text-body-2-reading text-label-alternative [font-feature-settings:'ss10']">
                {parentCreatedTime}
              </time>
            )}
          </div>
        )}

        {!awaitingVerification && (
          <div className="flex w-full flex-col gap-5">
            <div className="flex items-center gap-2">
              <div className="bg-fill-normal flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-md">
                <Image
                  src="/figma/chat-child-avatar.png"
                  alt={childName}
                  width={40}
                  height={40}
                  className="size-10 object-cover"
                />
              </div>
              <span className="text-body-2-normal text-label-normal [font-feature-settings:'ss10']">
                {childName}
              </span>
            </div>

            <div className="flex w-full flex-col gap-3">
              {childBubbleMessage && (
                <div className="flex flex-col items-start gap-2">
                  <div className="bg-background-elevated-normal max-w-[80%] rounded-tr-[16px] rounded-br-[16px] rounded-bl-[16px] px-4 py-2.5">
                    <p className="text-body-1-reading text-label-normal [font-feature-settings:'ss10']">
                      {childBubbleMessage}
                    </p>
                  </div>
                  {childBubbleTimestamp && (
                    <time className="text-body-2-reading text-label-alternative [font-feature-settings:'ss10']">
                      {childBubbleTimestamp}
                    </time>
                  )}
                </div>
              )}

              <div className="flex w-full flex-col items-start gap-3">
                <p className="flex w-full items-center justify-center gap-1 text-center [font-feature-settings:'ss10'] text-[16px] leading-[1.5]">
                  <span className="text-label-neutral font-semibold tracking-[-0.352px]">
                    {childName}
                  </span>
                  <span className="text-label-alternative font-normal">
                    {mode === 'proposal' ? copy.proposalNoticeSuffix : copy.verifyNoticeSuffix}
                  </span>
                </p>

                {mode === 'verify' && detail.completionImageUrl && (
                  <button
                    type="button"
                    onClick={() => router.push(ROUTES.parent.verifyDetail(detail.missionId))}
                    aria-label="미션 인증 상세 보기"
                    className="border-line-normal-normal relative flex size-[228px] shrink-0 cursor-pointer items-end justify-end overflow-hidden rounded-md border p-3 transition-opacity active:opacity-90"
                  >
                    {resolvedPhotoUrl ? (
                      <Image
                        src={resolvedPhotoUrl}
                        alt="미션 인증 사진"
                        fill
                        unoptimized
                        priority
                        sizes="228px"
                        className="object-cover"
                      />
                    ) : (
                      <div className="bg-fill-alternative absolute inset-0 flex items-center justify-center">
                        <ThumbnailDefault size={48} background="transparent" aria-hidden />
                      </div>
                    )}
                    <span className="border-line-solid-alternative text-static-white relative z-10 inline-flex items-center gap-1.5 rounded-full border bg-white/35 px-3 py-2 [font-feature-settings:'ss10'] text-[12px] leading-[1.333] font-semibold backdrop-blur-[4.3px]">
                      <Image src="/figma/chat-camera-badge.svg" width={12} height={12} alt="" />
                      <span>{copy.captureBadgeLabel}</span>
                    </span>
                  </button>
                )}
              </div>
            </div>

            <div className="bg-static-white flex w-[223px] flex-col gap-2 rounded-md p-4">
              <h2 className="text-body-1-normal text-label-neutral text-center [font-feature-settings:'ss10'] tracking-[-0.352px]">
                {mode === 'proposal' ? copy.proposalCard.title : copy.verifyCard.title}
              </h2>
              <p className="text-caption-2 text-label-alternative [font-feature-settings:'ss10'] break-keep">
                {mode === 'proposal' ? copy.proposalCard.description : copy.verifyCard.description}
              </p>
              <div className="mt-1 flex flex-col gap-[11px]">
                <button
                  type="button"
                  disabled={!canApprove || isDeciding}
                  onClick={handleFeedbackClick}
                  className="bg-background-normal-normal active:bg-background-normal-alternative text-label-neutral text-body-1-normal flex h-10 w-full cursor-pointer items-center justify-center rounded-sm px-4 py-2 [font-feature-settings:'ss10'] tracking-[-0.352px] transition-colors disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {copy.feedbackAction}
                </button>
                <button
                  type="button"
                  disabled={!canApprove || isDeciding}
                  onClick={handleApproveClick}
                  className={cx(
                    "text-body-1-normal flex h-10 w-full items-center justify-center rounded-sm border-[1.5px] px-4 py-2 [font-feature-settings:'ss10'] tracking-[-0.352px] transition-colors",
                    approved || !canApprove
                      ? 'border-line-solid-alternative text-label-disabled cursor-not-allowed bg-transparent'
                      : 'bg-periwinkle-50 active:bg-periwinkle-100 border-line-normal-normal text-primary-strong cursor-pointer',
                  )}
                >
                  {isDeciding ? '처리 중...' : approved ? copy.approvedAction : copy.approveAction}
                </button>
              </div>
            </div>
          </div>
        )}

        {(parentHistories.length > 0 || sentMessages.length > 0) && (
          <div className="flex w-full flex-col gap-3">
            {parentHistories.map((entry) => (
              <div key={entry.historyId} className="flex w-full flex-col items-end gap-2">
                <div className="bg-primary-subtle max-w-[80%] rounded-tl-[16px] rounded-br-[16px] rounded-bl-[16px] px-4 py-2.5">
                  <p className="text-body-1-reading text-label-normal [font-feature-settings:'ss10'] break-words">
                    {entry.message}
                  </p>
                </div>
                <time className="text-body-2-reading text-label-alternative [font-feature-settings:'ss10']">
                  {formatKoreanTime(entry.createdAt)}
                </time>
              </div>
            ))}
            {sentMessages.map((msg) => (
              <div key={msg.id} className="flex w-full flex-col items-end gap-2">
                <div className="bg-primary-subtle max-w-[80%] rounded-tl-[16px] rounded-br-[16px] rounded-bl-[16px] px-4 py-2.5">
                  <p className="text-body-1-reading text-label-normal [font-feature-settings:'ss10'] break-words">
                    {msg.text}
                  </p>
                </div>
                <time className="text-body-2-reading text-label-alternative [font-feature-settings:'ss10']">
                  {msg.timestamp}
                </time>
              </div>
            ))}
          </div>
        )}

        {approved && mode === 'verify' && (
          <div className="bg-static-white flex w-[224px] flex-col items-center gap-3 self-end rounded-md p-4">
            <div className="flex w-full flex-col items-center gap-2">
              <span aria-hidden className="py-4 text-[52px] leading-none">
                🎉
              </span>
              <p className="text-body-1-normal text-label-neutral text-center [font-feature-settings:'ss10'] tracking-[-0.352px]">
                {copy.rewardCard.title}
              </p>
              <p className="text-caption-2 text-label-alternative text-center [font-feature-settings:'ss10']">
                {copy.rewardCard.description}
              </p>
            </div>

            <div className="bg-saffron-100 border-saffron-400 flex w-full items-center justify-center gap-1 rounded-sm border p-[11px]">
              <span className="bg-saffron-300 text-caption-1 text-secondary-rest inline-flex items-center justify-center rounded-sm px-2 py-1 [font-feature-settings:'ss10']">
                P
              </span>
              <span className="text-caption-1 text-secondary-rest [font-feature-settings:'ss10']">
                {detail.rewardPoint.toLocaleString()} 획득
              </span>
            </div>
          </div>
        )}

        <div ref={scrollEndRef} />
      </div>

      <form
        onSubmit={handleSendMessage}
        className="bg-static-white -mx-5 flex shrink-0 items-center px-5 pt-4 pb-[calc(16px+env(safe-area-inset-bottom,0px))]"
      >
        <div className="bg-static-white border-line-solid-normal focus-within:border-periwinkle-400 flex flex-1 items-center gap-2 rounded-md border px-3 py-2.5 transition-colors">
          <input
            id="mission-chat-composer"
            name="message"
            type="text"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder={copy.composerPlaceholder}
            aria-label="메시지 입력"
            className="text-body-1-reading text-label-normal placeholder:text-label-alternative min-w-0 flex-1 bg-transparent [font-feature-settings:'ss10'] outline-none"
          />
          <button
            type="submit"
            aria-label="메시지 전송"
            className="bg-primary-normal active:bg-primary-heavy flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-sm transition-colors"
          >
            <Image src="/figma/chat-arrow-up.svg" width={20} height={20} alt="" />
          </button>
        </div>
      </form>
    </div>
  );
}

export default function ParentMissionChatPage() {
  return (
    <Suspense
      fallback={
        <div className="bg-common-0 text-label-alternative flex min-h-0 flex-1 items-center justify-center text-sm">
          미션 채팅을 불러오는 중이에요.
        </div>
      }
    >
      <ParentMissionChatContent />
    </Suspense>
  );
}
