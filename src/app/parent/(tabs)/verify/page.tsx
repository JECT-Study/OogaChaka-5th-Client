'use client';

import dayjs from 'dayjs';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Fragment, useMemo, useState } from 'react';
import { cx, Dropdown, Empty, Thumbnail } from '@/components';
import ThumbnailDefault from '@/components/Icon/ThumbnailDefault';
import {
  MISSION_CHAT_CHIPS,
  MISSION_CHAT_MESSAGES,
  MISSION_CHAT_REQUEST_FILTERS,
  MISSION_CHAT_SORT_OPTIONS,
  ROUTES,
} from '@/constants';
import {
  parseMissionError,
  toMissionChatRoomItem,
  toMissionRequestItem,
  useGetCompletionRequests,
  useGetMissions,
  useGetRegistrationRequests,
} from '@/service/mission';
import type {
  MissionChatChipFilter,
  MissionChatRoomItem,
  MissionChatSortOrder,
  MissionRequestItem,
  MissionRequestStatusFilter,
  MissionVerificationStatus,
} from '@/types/mission/types';

const CHAT_STATUS_BADGE_STYLES: Record<MissionVerificationStatus, string> = {
  PENDING: 'bg-status-background-warning text-status-foreground-warning',
  RETRY: 'bg-status-background-danger text-status-foreground-danger',
  APPROVED: 'bg-status-background-positive text-status-foreground-positive',
};

export default function ParentMissionChatListPage() {
  const router = useRouter();
  const [activeChip, setActiveChip] = useState<MissionChatChipFilter>('IN_PROGRESS');
  const [sortOrder, setSortOrder] = useState<MissionChatSortOrder>('REGISTERED');
  const [requestFilter, setRequestFilter] = useState<MissionRequestStatusFilter>('PENDING');

  const {
    data: completionMissions,
    isPending: isCompletionPending,
    isError: isCompletionError,
    error: completionError,
    refetch: refetchCompletions,
  } = useGetCompletionRequests();

  const {
    data: registrationMissions,
    isPending: isRegistrationPending,
    isError: isRegistrationError,
    error: registrationError,
    refetch: refetchRegistrations,
  } = useGetRegistrationRequests();

  // 인증 요청 전(TODO) 미션은 completion-requests에 내려오지 않아 오늘 진행 중인 미션을 따로 받는다.
  const [today] = useState(() => dayjs().format('YYYY-MM-DD'));
  const {
    data: todoMissions,
    isPending: isTodoPending,
    isError: isTodoError,
    error: todoError,
    refetch: refetchTodos,
  } = useGetMissions({ date: today, statuses: ['TODO'] });

  const chatRooms = useMemo(() => {
    const completionIds = new Set((completionMissions ?? []).map((mission) => mission.missionId));
    const todoRooms = (todoMissions ?? [])
      .filter((mission) => mission.status === 'TODO' && !completionIds.has(mission.missionId))
      .map(toMissionChatRoomItem);
    const completionRooms = (completionMissions ?? []).map(toMissionChatRoomItem);
    const proposalRooms = (registrationMissions ?? [])
      .filter((mission) => mission.status === 'PROPOSED' || mission.status === 'PROPOSAL_REJECTED')
      .map(toMissionChatRoomItem);
    return [...todoRooms, ...completionRooms, ...proposalRooms];
  }, [completionMissions, registrationMissions, todoMissions]);

  const missionRequests = useMemo(
    () => (registrationMissions ?? []).map(toMissionRequestItem),
    [registrationMissions],
  );

  const requestBadgeCount = useMemo(
    () => (registrationMissions ?? []).filter((mission) => mission.status === 'PROPOSED').length,
    [registrationMissions],
  );

  const pendingReviewCount = useMemo(
    () =>
      (completionMissions ?? []).filter((mission) => mission.status === 'VERIFICATION_REQUESTED')
        .length,
    [completionMissions],
  );

  const filteredRooms = useMemo(() => {
    const rooms = chatRooms.filter((room) => room.category === activeChip);
    if (sortOrder === 'LATEST') {
      return [...rooms].reverse();
    }
    return rooms;
  }, [activeChip, chatRooms, sortOrder]);

  const filteredRequests = useMemo(() => {
    if (requestFilter === 'ALL') {
      return missionRequests;
    }
    return missionRequests.filter((item) => item.status === requestFilter);
  }, [missionRequests, requestFilter]);

  function handleSelectChatRoom(room: MissionChatRoomItem) {
    router.push(
      ROUTES.parent.missionChat({
        chatRoomId: room.chatRoomId,
        missionId: room.missionId,
        mode: room.category === 'REQUEST' ? 'proposal' : 'verify',
      }),
    );
  }

  function handleSelectRequest(request: MissionRequestItem) {
    router.push(
      ROUTES.parent.missionChat({
        missionId: request.requestId,
        mode: 'proposal',
      }),
    );
  }

  function handleReviewBannerClick() {
    // TODO 미션도 PENDING으로 표시되므로, 실제 인증 요청이 온 미션을 골라 연다.
    const firstRequested = (completionMissions ?? []).find(
      (mission) => mission.status === 'VERIFICATION_REQUESTED',
    );
    if (firstRequested) {
      handleSelectChatRoom(toMissionChatRoomItem(firstRequested));
    }
  }

  const isRequestChip = activeChip === 'REQUEST';
  const isChatPending = isRequestChip
    ? isRegistrationPending
    : isCompletionPending || isTodoPending;
  const isChatError = isRequestChip ? isRegistrationError : isCompletionError || isTodoError;
  const chatError = isRequestChip ? registrationError : (completionError ?? todoError);

  return (
    <div className="bg-common-0 flex flex-1 flex-col pb-8">
      <header className="bg-common-0 pt-safe sticky top-0 z-20 -mx-5 px-5 pt-2 pb-3">
        <h1 className="text-heading-1 text-label-strong py-2 [font-feature-settings:'ss10']">
          {MISSION_CHAT_MESSAGES.pageTitle}
        </h1>

        <div role="tablist" aria-label="미션 채팅 필터" className="flex items-center gap-2 pt-2">
          {MISSION_CHAT_CHIPS.map((chip) => {
            const selected = chip.id === activeChip;
            const showBadge = chip.id === 'REQUEST' && requestBadgeCount > 0;
            return (
              <button
                key={chip.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveChip(chip.id)}
                className={cx(
                  'border-line-normal-normal inline-flex cursor-pointer items-center justify-center gap-2 rounded-[32px] border-[1.5px] px-5 py-2 text-[18px] leading-[1.445] font-semibold tracking-[-0.0072px] whitespace-nowrap transition-colors [-webkit-tap-highlight-color:transparent] focus:outline-none',
                  selected
                    ? 'bg-secondary-rest text-static-white border-secondary-rest'
                    : 'bg-common-0 text-label-neutral',
                )}
              >
                <span>{chip.label}</span>
                {showBadge && (
                  <span className="bg-accent-foreground-pink text-background-elevated-normal inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1 [font-feature-settings:'ss10'] text-[14px] leading-none font-bold">
                    {requestBadgeCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </header>

      <section className="mt-4 flex flex-col gap-5">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-heading-2 text-label-neutral [font-feature-settings:'ss10'] whitespace-nowrap">
            {MISSION_CHAT_MESSAGES.allSectionTitle}
          </h2>
          <Dropdown
            active
            variant="neutral"
            list={MISSION_CHAT_SORT_OPTIONS}
            value={sortOrder}
            onChange={(value) => setSortOrder(value as MissionChatSortOrder)}
            icon={<Image src="/figma/mission-filter-chevron.svg" width={24} height={24} alt="" />}
          />
        </div>

        <div className="flex flex-col">
          {activeChip === 'IN_PROGRESS' && pendingReviewCount > 0 && (
            <button
              type="button"
              onClick={handleReviewBannerClick}
              className="bg-space-indigo-600 -mx-5 flex w-[calc(100%+40px)] cursor-pointer items-center justify-between px-5 py-4 text-left transition-opacity active:opacity-90"
            >
              <span className="text-headline-1-normal text-static-white whitespace-nowrap">
                {MISSION_CHAT_MESSAGES.reviewBannerTitle}
              </span>
              <span className="bg-static-white border-cool-neutral-10 text-lavender-grey-700 inline-flex items-center justify-center rounded-md border-[1.5px] px-3 py-2 [font-feature-settings:'ss10'] text-[12px] leading-[1.333] font-semibold tracking-[0.036px] whitespace-nowrap">
                {MISSION_CHAT_MESSAGES.reviewBannerBadge(pendingReviewCount)}
              </span>
            </button>
          )}

          {isChatPending ? (
            <div className="flex flex-col gap-3 py-4" aria-label="미션 채팅 목록을 불러오는 중">
              <div className="bg-fill-alternative h-20 animate-pulse rounded-md" />
              <div className="bg-fill-alternative h-20 animate-pulse rounded-md" />
            </div>
          ) : isChatError ? (
            <div role="alert" className="py-6">
              <Empty
                title="미션 채팅을 불러오지 못했어요."
                description={parseMissionError(chatError).message}
                actionLabel="다시 시도"
                onAction={() => {
                  void refetchCompletions();
                  void refetchRegistrations();
                  void refetchTodos();
                }}
              />
            </div>
          ) : filteredRooms.length === 0 ? (
            <div className="py-6">
              <Empty
                title={MISSION_CHAT_MESSAGES.emptyChatTitle}
                description={MISSION_CHAT_MESSAGES.emptyChatDescription}
              />
            </div>
          ) : (
            <ul className="flex flex-col">
              {filteredRooms.map((room, index) => (
                <Fragment key={room.chatRoomId}>
                  {index > 0 && (
                    <li
                      role="separator"
                      aria-hidden
                      className="bg-line-normal-alternative -mx-5 h-px"
                    />
                  )}
                  <li>
                    <button
                      type="button"
                      onClick={() => handleSelectChatRoom(room)}
                      className="active:bg-label-normal/10 -mx-5 flex w-[calc(100%+40px)] cursor-pointer items-center gap-3 px-5 py-4 text-left transition-colors"
                    >
                      <Thumbnail
                        src={room.thumbnailUrl}
                        alt={room.title}
                        loading={index < 4 ? 'eager' : undefined}
                        className="bg-fill-alternative aspect-auto h-16 w-24 shrink-0 rounded-sm"
                        fallback={
                          <div className="flex size-full items-center justify-center">
                            <ThumbnailDefault size={48} background="transparent" aria-hidden />
                          </div>
                        }
                      />

                      <div className="flex min-w-0 flex-1 items-start justify-between gap-2 self-stretch">
                        <div className="flex min-w-0 flex-1 flex-col justify-center gap-2 self-stretch">
                          <div className="flex min-w-0 items-center gap-2">
                            <span className="text-body-1-normal text-label-normal truncate [font-feature-settings:'ss10'] tracking-[-0.352px]">
                              {room.title}
                            </span>
                            <span
                              className={cx(
                                "text-caption-2 inline-flex shrink-0 items-center justify-center rounded-[6px] px-[7px] py-1 [font-feature-settings:'ss10'] font-medium whitespace-nowrap",
                                CHAT_STATUS_BADGE_STYLES[room.status],
                              )}
                            >
                              {MISSION_CHAT_MESSAGES.status[room.status]}
                            </span>
                          </div>
                          <p className="text-body-2-reading text-label-alternative truncate [font-feature-settings:'ss10']">
                            {room.lastMessage}
                          </p>
                        </div>

                        <div className="flex shrink-0 flex-col items-end justify-between self-stretch py-0.5">
                          <time className="text-caption-2 text-label-alternative [font-feature-settings:'ss10'] font-medium">
                            {room.updatedAt}
                          </time>
                          {room.unreadCount > 0 && (
                            <span
                              aria-label={`안 읽은 메시지 ${room.unreadCount}건`}
                              className="bg-accent-foreground-pink text-background-elevated-normal inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1 [font-feature-settings:'ss10'] text-[14px] leading-none font-bold"
                            >
                              {room.unreadCount}
                            </span>
                          )}
                        </div>
                      </div>
                    </button>
                  </li>
                </Fragment>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section className="mt-10 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-heading-2 text-label-normal [font-feature-settings:'ss10'] whitespace-nowrap">
            {MISSION_CHAT_MESSAGES.requestSectionTitle}
          </h2>
          <Dropdown
            active
            variant="neutral"
            placement="top"
            list={MISSION_CHAT_REQUEST_FILTERS}
            value={requestFilter}
            onChange={(value) => setRequestFilter(value as MissionRequestStatusFilter)}
            icon={<Image src="/figma/mission-filter-chevron.svg" width={24} height={24} alt="" />}
          />
        </div>

        {isRegistrationPending ? (
          <div className="flex flex-col gap-3 py-4" aria-label="요청 미션을 불러오는 중">
            <div className="bg-fill-alternative h-16 animate-pulse rounded-md" />
          </div>
        ) : isRegistrationError ? (
          <div role="alert" className="py-6">
            <Empty
              title="요청 미션을 불러오지 못했어요."
              description={parseMissionError(registrationError).message}
              actionLabel="다시 시도"
              onAction={() => void refetchRegistrations()}
            />
          </div>
        ) : filteredRequests.length === 0 ? (
          <div className="py-6">
            <Empty
              title={MISSION_CHAT_MESSAGES.emptyRequestTitle}
              description={MISSION_CHAT_MESSAGES.emptyRequestDescription}
            />
          </div>
        ) : (
          <ul className="flex flex-col py-3">
            {filteredRequests.map((request, index) => (
              <Fragment key={request.requestId}>
                {index > 0 && (
                  <li
                    role="separator"
                    aria-hidden
                    className="bg-line-normal-alternative -mx-5 h-px"
                  />
                )}
                <li>
                  <button
                    type="button"
                    onClick={() => handleSelectRequest(request)}
                    className={cx(
                      'active:bg-label-normal/10 -mx-5 flex w-[calc(100%+40px)] cursor-pointer flex-col gap-2 px-5 text-left transition-colors',
                      index === 0
                        ? 'pb-3'
                        : index === filteredRequests.length - 1
                          ? 'pt-3'
                          : 'py-3',
                    )}
                  >
                    <time className="text-body-1-normal text-label-alternative [font-feature-settings:'ss10'] tracking-[-0.352px]">
                      {request.requestedAt}
                    </time>
                    <div className="flex h-16 w-full flex-col justify-center gap-2">
                      <h3 className="text-body-1-normal text-label-normal truncate [font-feature-settings:'ss10'] tracking-[-0.352px]">
                        {request.title}
                      </h3>
                      {request.description && (
                        <p className="text-body-1-normal text-label-alternative h-[23px] truncate [font-feature-settings:'ss10'] tracking-[-0.352px]">
                          {request.description}
                        </p>
                      )}
                    </div>
                  </button>
                </li>
              </Fragment>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
