import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { CHILD_CHAT_MESSAGES as M } from '@/constants/childMission';
import { fetchApi } from '@/service/api';
import type { ApiEnvelope } from '@/service/auth/types';
import type {
  ChildChatMessage,
  ChildChatRoom,
  ChildChatRoomDetail,
  ChildChatRoomList,
  ChildChatRoomStatus,
  ChildChatTab,
} from '@/types/child/mission';
import type {
  MissionDetailResponse,
  MissionHistoryResponse,
  MissionResponse,
  MissionStatus,
} from '@/types/mission/types';
import { childKeys } from './childKeys';
import { today } from './childMappers';
import { fetchMissions } from './useGetChildHome';
import { toUploadImage } from '@/lib/toUploadImage';

const BASE = '/api/v1/missions';

const roomsKey = (tab: ChildChatTab, sort: string) => [...childKeys.all, 'chat-rooms', tab, sort] as const;
const roomKey = (missionId: number | null) => [...childKeys.all, 'chat-room', missionId] as const;

function isExpired(endDate: string) {
  return dayjs(endDate).isBefore(dayjs(), 'day');
}

function toRoomStatus(status: MissionStatus, endDate: string): ChildChatRoomStatus {
  switch (status) {
    case 'PROPOSED':
    case 'PROPOSAL_REJECTED':
      return 'REQUESTED';
    case 'COMPLETED':
      return 'DONE';
    case 'VERIFICATION_REQUESTED':
      return 'WAITING';
    case 'REJECTED':
      return isExpired(endDate) ? 'FAILED' : 'NEEDS_FIX';
    default:
      return isExpired(endDate) ? 'FAILED' : 'WAITING';
  }
}

async function fetchList(path: string, statuses: MissionStatus[]) {
  const response = await fetchApi<ApiEnvelope<MissionResponse[]>>(`${BASE}/${path}`, {
    params: { statuses },
    paramsSerializer: { indexes: null },
  });
  return response.data.data;
}

async function fetchHistories(missionId: number) {
  const response = await fetchApi<ApiEnvelope<MissionHistoryResponse[]>>(
    `${BASE}/${missionId}/histories`,
  );
  return response.data.data;
}

async function fetchTabMissions(tab: ChildChatTab) {
  if (tab === 'REQUEST') {
    return fetchList('registration-requests', ['PROPOSED', 'PROPOSAL_REJECTED']);
  }
  const [requested, todos] = await Promise.all([
    fetchList('completion-requests', ['VERIFICATION_REQUESTED', 'REJECTED', 'COMPLETED']),
    tab === 'IN_PROGRESS' ? fetchMissions(today(), ['TODO']) : Promise.resolve([]),
  ]);
  const merged = [...requested, ...todos.filter((todo) => !requested.some((item) => item.missionId === todo.missionId))];
  return merged.filter((mission) => {
    const ended = mission.status === 'COMPLETED' || isExpired(mission.endDate);
    return tab === 'ENDED' ? ended : !ended;
  });
}

export function toChatMessages(
  histories: MissionHistoryResponse[],
  rewardPoint: number,
): ChildChatMessage[] {
  const messages: ChildChatMessage[] = [];
  let lastPhoto: string | null = null;

  histories.forEach((history) => {
    let seq = 0;
    const id = () => history.historyId * 10 + seq++;
    const sentAt = history.createdAt;
    const sender = history.actor.familyRole === 'CHILD' ? 'ME' : 'GUARDIAN';
    const pushText = () => {
      if (history.message) messages.push({ id: id(), type: 'TEXT', sender, text: history.message, sentAt });
    };

    switch (history.actionType) {
      case 'REGISTRATION_REQUESTED':
      case 'REGISTRATION_RESUBMITTED':
        messages.push({ id: id(), type: 'NOTICE', highlight: history.actor.nickname, text: M.proposedNotice, sentAt });
        pushText();
        break;
      case 'COMPLETION_REQUESTED':
      case 'COMPLETION_RETRIED':
        messages.push({ id: id(), type: 'NOTICE', highlight: history.actor.nickname, text: M.verifiedNotice, sentAt });
        if (history.imageUrl) {
          lastPhoto = history.imageUrl;
          messages.push({ id: id(), type: 'PHOTO', sender: 'ME', photoUrl: history.imageUrl, sentAt });
        }
        pushText();
        break;
      case 'COMPLETION_REJECTED':
        messages.push({ id: id(), type: 'NOTICE', text: M.retryNotice, sentAt });
        messages.push({ id: id(), type: 'RETRY_REQUEST', reason: history.message ?? '', photoUrl: lastPhoto, sentAt });
        break;
      case 'COMPLETION_APPROVED':
        pushText();
        messages.push({ id: id(), type: 'REWARD', points: rewardPoint, sentAt });
        break;
      case 'REGISTRATION_APPROVED':
      case 'REGISTRATION_REJECTED':
        pushText();
        break;
      default:
        break;
    }
  });
  return messages;
}

/** 채팅 맨 위에 보여 줄 미션 내용. 작성자에 따라 보호자 또는 내 말풍선이 된다. */
function toMissionMessage(
  mission: MissionDetailResponse,
  histories: MissionHistoryResponse[],
): ChildChatMessage[] {
  const byChild = mission.createdBy.familyRole === 'CHILD';
  const text = mission.content?.trim() || (byChild ? '' : mission.title);
  // 자녀 제안은 요청 이력에 같은 내용이 있으면 두 번 보여 주지 않는다.
  const alreadyShown = byChild && histories.some((history) => history.message?.trim() === text);
  if (!text || alreadyShown) return [];
  return [
    {
      id: 0,
      type: 'TEXT',
      sender: byChild ? 'ME' : 'GUARDIAN',
      text,
      sentAt: histories[0]?.createdAt ?? mission.startDate,
    },
  ];
}

function previewOf(messages: ChildChatMessage[]) {
  for (let i = messages.length - 1; i >= 0; i -= 1) {
    const message = messages[i];
    if (message.type === 'TEXT') return message.text;
    if (message.type === 'NOTICE') return `${message.highlight ?? ''}${message.text}`;
    if (message.type === 'RETRY_REQUEST') return message.reason;
    if (message.type === 'REWARD') return M.rewardTitle;
  }
  return '';
}

export function useGetChatRooms(tab: ChildChatTab, sort: string) {
  return useQuery({
    queryKey: roomsKey(tab, sort),
    queryFn: async (): Promise<ChildChatRoomList> => {
      const missions = await fetchTabMissions(tab);
      const rooms: ChildChatRoom[] = await Promise.all(
        missions.map(async (mission) => {
          const histories = await fetchHistories(mission.missionId).catch(() => []);
          const messages = toChatMessages(histories, mission.rewardPoint);
          return {
            chatRoomId: mission.missionId,
            missionId: mission.missionId,
            title: mission.title,
            preview: previewOf(messages),
            status: toRoomStatus(mission.status, mission.endDate),
            updatedAt: histories.at(-1)?.createdAt ?? mission.startDate,
            unreadCount: 0,
            thumbnailUrl: null,
          };
        }),
      );
      rooms.sort((a, b) =>
        sort === 'LATEST'
          ? dayjs(b.updatedAt).valueOf() - dayjs(a.updatedAt).valueOf()
          : a.missionId - b.missionId,
      );
      return {
        reviewCount: rooms.filter((room) => room.status === 'NEEDS_FIX').length,
        requestUnreadCount: 0,
        rooms,
      };
    },
    placeholderData: (previous) => previous,
  });
}

export function useGetChatRoom(missionId: number | null) {
  return useQuery({
    queryKey: roomKey(missionId),
    enabled: missionId !== null,
    queryFn: async (): Promise<ChildChatRoomDetail> => {
      const [detail, histories] = await Promise.all([
        fetchApi<ApiEnvelope<MissionDetailResponse>>(`${BASE}/${missionId}`),
        fetchHistories(missionId!),
      ]);
      const mission = detail.data.data;
      return {
        chatRoomId: mission.missionId,
        mission: {
          missionId: mission.missionId,
          title: mission.title,
          description: mission.content ?? '',
          dueDate: mission.endDate,
          points: mission.rewardPoint,
        },
        status: toRoomStatus(mission.status, mission.endDate),
        thumbnailUrl: null,
        messages: [
          ...toMissionMessage(mission, histories),
          ...toChatMessages(histories, mission.rewardPoint),
        ],
      };
    },
  });
}

export function useSendChatMessage(missionId: number | null) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: { text?: string; image?: File }) => {
      if (!payload.image) return;
      const body = new FormData();
      body.append('request', new Blob([JSON.stringify({ message: null })], { type: 'application/json' }));
      body.append('file', await toUploadImage(payload.image));
      await fetchApi(`${BASE}/${missionId}/completion-requests`, { method: 'POST', data: body });
    },
    onSuccess: (_, payload) => {
      const text = payload.text?.trim();
      if (text) {
        queryClient.setQueryData<ChildChatRoomDetail>(roomKey(missionId), (prev) =>
          prev
            ? {
                ...prev,
                messages: [
                  ...prev.messages,
                  { id: Date.now(), type: 'TEXT', sender: 'ME', text, sentAt: new Date().toISOString() },
                ],
              }
            : prev,
        );
        return;
      }
      void queryClient.invalidateQueries({ queryKey: childKeys.all });
    },
  });
}
