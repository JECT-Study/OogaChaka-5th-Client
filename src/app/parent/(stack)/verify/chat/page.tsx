'use client';

import dayjs from 'dayjs';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useRef, useState, type FormEvent } from 'react';
import { ChevronLeft, ChevronRight, cx, IconButton, snackbar } from '@/components';
import ThumbnailDefault from '@/components/Icon/ThumbnailDefault';
import {
  MISSION_CHAT_ROOM_MESSAGES,
  MOCK_CHILD_GROWTH,
  MOCK_MISSION_CHAT_ROOMS,
  MOCK_MISSION_REQUESTS,
  MOCK_PARENT_HOME_MISSIONS,
  ROUTES,
} from '@/constants';
import { useOverlayStore } from '@/store/useOverlayStore';

interface SentMessage {
  id: string;
  text: string;
  timestamp: string;
}

function formatKoreanTime(date: dayjs.Dayjs) {
  const hour = date.hour();
  const period = hour < 12 ? '오전' : '오후';
  const displayHour = hour % 12 || 12;
  return `${period} ${displayHour}:${String(date.minute()).padStart(2, '0')}`;
}

function ParentMissionChatContent() {
  const searchParams = useSearchParams();

  const chatRoomIdParam = Number(searchParams.get('chatRoomId'));
  const missionIdParam = Number(searchParams.get('missionId'));
  const modeParam = searchParams.get('mode');

  const room =
    MOCK_MISSION_CHAT_ROOMS.find((item) => item.chatRoomId === chatRoomIdParam) ??
    MOCK_MISSION_CHAT_ROOMS.find((item) => item.missionId === missionIdParam) ??
    MOCK_MISSION_CHAT_ROOMS[0];

  const missionId =
    Number.isInteger(missionIdParam) && missionIdParam > 0 ? missionIdParam : room.missionId;

  const mode: 'verify' | 'proposal' =
    modeParam === 'proposal' || (!modeParam && room.category === 'REQUEST') ? 'proposal' : 'verify';

  return (
    <ParentMissionChatRoom
      key={`${room.chatRoomId}-${missionId}-${mode}`}
      room={room}
      missionId={missionId}
      mode={mode}
    />
  );
}

interface IParentMissionChatRoomProps {
  room: (typeof MOCK_MISSION_CHAT_ROOMS)[number];
  missionId: number;
  mode: 'verify' | 'proposal';
}

function ParentMissionChatRoom({ room, missionId, mode }: IParentMissionChatRoomProps) {
  const router = useRouter();
  const { openOverlay } = useOverlayStore();
  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  const homeMission = MOCK_PARENT_HOME_MISSIONS.find((item) => item.missionId === missionId);
  const requestMission = MOCK_MISSION_REQUESTS.find((item) => item.requestId === missionId);

  const copy = MISSION_CHAT_ROOM_MESSAGES;
  const isInitiallyApproved = room.status === 'APPROVED';

  const [approved, setApproved] = useState(isInitiallyApproved);
  const [draft, setDraft] = useState('');
  const [sentMessages, setSentMessages] = useState<SentMessage[]>([
    {
      id: 'initial-reply',
      text: '위치로 의도를 고릅니다.',
      timestamp: '오후 3:10',
    },
  ]);

  const contextTitle =
    mode === 'proposal'
      ? (requestMission?.title ?? '강아지 산책 미션')
      : (homeMission?.title ?? '내일 준비물 챙기기');
  const contextDescription =
    mode === 'proposal'
      ? (requestMission?.description ?? '설명 텍스트가 들어가는 자리로 미션 내용이 적혀있습니다.')
      : (homeMission?.description ?? '준비물을 챙기고 사진으로 인증해요');

  function handleContextCardClick() {
    if (mode === 'proposal') {
      router.push(ROUTES.parent.missionProposalDetail(missionId));
      return;
    }
    router.push(ROUTES.parent.missionDetail(missionId));
  }

  function handleFeedbackClick() {
    if (mode === 'proposal') {
      router.push(ROUTES.parent.missionProposalFeedback(missionId));
      return;
    }
    router.push(ROUTES.parent.verifyRetry(missionId));
  }

  function handleApproveClick() {
    if (approved) return;

    const modalCopy = mode === 'proposal' ? copy.proposalApproveModal : copy.approveModal;

    openOverlay({
      type: 'confirm-dialog',
      title: modalCopy.title,
      description: modalCopy.description,
      secondaryLabel: modalCopy.cancelLabel,
      primaryLabel: modalCopy.confirmLabel,
      primaryAppearance: 'filled',
      onPrimary: () => {
        // TODO: 미션 인증/제안 승인 API 연동 시 mutation 호출로 교체
        setApproved(true);
        snackbar(mode === 'proposal' ? copy.proposalApproveSuccess : copy.approveSuccess, {
          message: true,
          position: 'bottom-center',
        });
        requestAnimationFrame(() => {
          scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
        });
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
            {copy.dueDateLabel}
          </span>
          <span
            className={cx(
              "text-label-1-normal inline-flex items-center justify-center rounded-[6px] px-[7px] py-1 [font-feature-settings:'ss10'] whitespace-nowrap",
              approved
                ? 'bg-status-background-positive text-status-foreground-positive'
                : 'bg-status-background-warning text-status-foreground-warning',
            )}
          >
            {approved ? copy.statusApproved : copy.statusPending}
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

        <div className="flex w-full shrink-0 items-center justify-center gap-2 py-1">
          <span aria-hidden className="bg-line-normal-normal h-px flex-1" />
          <span className="text-label-1-reading text-label-assistive [font-feature-settings:'ss10'] whitespace-nowrap">
            {copy.dateSeparator}
          </span>
          <span aria-hidden className="bg-line-normal-normal h-px flex-1" />
        </div>

        <div className="flex w-full flex-col gap-5">
          <div className="flex items-center gap-2">
            <div className="bg-fill-normal flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-md">
              <Image
                src="/figma/chat-child-avatar.png"
                alt={MOCK_CHILD_GROWTH.childName}
                width={40}
                height={40}
                className="size-10 object-cover"
              />
            </div>
            <span className="text-body-2-normal text-label-normal [font-feature-settings:'ss10']">
              {MOCK_CHILD_GROWTH.childName}
            </span>
          </div>

          <div className="flex w-full flex-col gap-3">
            <div className="flex flex-col items-start gap-2">
              <div className="bg-background-elevated-normal max-w-[80%] rounded-tr-[16px] rounded-br-[16px] rounded-bl-[16px] px-4 py-2.5">
                <p className="text-body-1-reading text-label-normal [font-feature-settings:'ss10']">
                  위치로 의도를 고릅니다.
                </p>
              </div>
              <time className="text-body-2-reading text-label-alternative [font-feature-settings:'ss10']">
                오후 3:10
              </time>
            </div>

            <div className="flex w-full flex-col items-start gap-3">
              <p className="flex w-full items-center justify-center gap-1 text-center [font-feature-settings:'ss10'] text-[16px] leading-[1.5]">
                <span className="text-label-neutral font-semibold tracking-[-0.352px]">
                  {MOCK_CHILD_GROWTH.childName}
                </span>
                <span className="text-label-alternative font-normal">
                  {mode === 'proposal' ? copy.proposalNoticeSuffix : copy.verifyNoticeSuffix}
                </span>
              </p>

              {mode === 'verify' && (
                <button
                  type="button"
                  onClick={() => router.push(ROUTES.parent.verifyDetail(missionId))}
                  aria-label="미션 인증 상세 보기"
                  className="border-line-normal-normal relative flex size-[228px] shrink-0 cursor-pointer items-end justify-end overflow-hidden rounded-md border p-3 transition-opacity active:opacity-90"
                >
                  <Image
                    src="/figma/chat-mission-photo.png"
                    alt="미션 인증 사진"
                    fill
                    priority
                    sizes="228px"
                    className="object-cover"
                  />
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
                onClick={handleFeedbackClick}
                className="bg-background-normal-normal active:bg-background-normal-alternative text-label-neutral text-body-1-normal flex h-10 w-full cursor-pointer items-center justify-center rounded-sm px-4 py-2 [font-feature-settings:'ss10'] tracking-[-0.352px] transition-colors"
              >
                {copy.feedbackAction}
              </button>
              <button
                type="button"
                disabled={approved}
                onClick={handleApproveClick}
                className={cx(
                  "text-body-1-normal flex h-10 w-full items-center justify-center rounded-sm border-[1.5px] px-4 py-2 [font-feature-settings:'ss10'] tracking-[-0.352px] transition-colors",
                  approved
                    ? 'border-line-solid-alternative text-label-disabled cursor-not-allowed bg-transparent'
                    : 'bg-periwinkle-50 active:bg-periwinkle-100 border-line-normal-normal text-primary-strong cursor-pointer',
                )}
              >
                {approved ? copy.approvedAction : copy.approveAction}
              </button>
            </div>
          </div>
        </div>

        <div className="flex w-full flex-col gap-3">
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

        {approved && (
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
                {copy.rewardCard.points} 획득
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
