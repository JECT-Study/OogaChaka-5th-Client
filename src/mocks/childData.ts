import type {
  ChildChatMessage,
  ChildChatRoomStatus,
  ChildMissionDetail,
} from '@/types/child/mission';
import type { ChildHomeMission } from '@/types/child/types';

export function daysFromToday(offset: number) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return date.toISOString().slice(0, 10);
}

export function isoMinutesAgo(minutes: number) {
  return new Date(Date.now() - minutes * 60_000).toISOString();
}

export type MissionRecord = ChildMissionDetail & { thumbnailUrl: string | null; createdAt: string };

const SAMPLE_PHOTO = '/figma/chat-mission-photo.png';

export const missions: MissionRecord[] = [
  {
    missionId: 1,
    chatRoomId: 1,
    title: '강아지 산책 미션',
    description: '저녁 먹고 강아지와 20분 동안 동네를 한 바퀴 산책해요.',
    points: 300,
    dueDate: daysFromToday(0),
    status: 'PENDING_APPROVAL',
    verification: { photoUrl: SAMPLE_PHOTO, verifiedAt: daysFromToday(0), message: '산책 다녀왔어요!' },
    retryReason: null,
    thumbnailUrl: SAMPLE_PHOTO,
    createdAt: isoMinutesAgo(600),
  },
  {
    missionId: 2,
    chatRoomId: 2,
    title: '방 정리하기',
    description: '책상 위 물건을 제자리에 두고 바닥의 장난감을 상자에 담아요.',
    points: 200,
    dueDate: daysFromToday(0),
    status: 'RETRY',
    verification: { photoUrl: SAMPLE_PHOTO, verifiedAt: daysFromToday(-1), message: '정리했어요' },
    retryReason: '책상 위가 잘 보이게 다시 촬영해 주세요.',
    thumbnailUrl: SAMPLE_PHOTO,
    createdAt: isoMinutesAgo(500),
  },
  {
    missionId: 3,
    chatRoomId: 3,
    title: '수학 문제집 2쪽 풀기',
    description: '문제집 24~25쪽을 풀고 틀린 문제에 표시해요.',
    points: 400,
    dueDate: daysFromToday(0),
    status: 'IN_PROGRESS',
    verification: null,
    retryReason: null,
    thumbnailUrl: null,
    createdAt: isoMinutesAgo(400),
  },
  {
    missionId: 4,
    chatRoomId: 4,
    title: '줄넘기 100번',
    description: '놀이터에서 줄넘기를 100번 해요.',
    points: 100,
    dueDate: daysFromToday(3),
    status: 'IN_PROGRESS',
    verification: null,
    retryReason: null,
    thumbnailUrl: null,
    createdAt: isoMinutesAgo(300),
  },
  {
    missionId: 5,
    chatRoomId: 5,
    title: '식물에 물 주기',
    description: '베란다 화분 세 개에 물을 줘요.',
    points: 100,
    dueDate: daysFromToday(-2),
    status: 'FAILED',
    verification: null,
    retryReason: null,
    thumbnailUrl: null,
    createdAt: isoMinutesAgo(3000),
  },
  {
    missionId: 6,
    chatRoomId: 6,
    title: '책 한 권 읽기',
    description: '마감 기한을 맞춰 동화책 한 권을 끝까지 읽어요.',
    points: 500,
    dueDate: daysFromToday(-2),
    status: 'SUCCESS',
    verification: { photoUrl: SAMPLE_PHOTO, verifiedAt: daysFromToday(-2), message: '다 읽었어요' },
    retryReason: null,
    thumbnailUrl: SAMPLE_PHOTO,
    createdAt: isoMinutesAgo(4000),
  },
];

let nextMissionId = 100;

export function addRequestedMission(input: {
  title: string;
  points: number;
  dueDate: string;
}): MissionRecord {
  const id = nextMissionId++;
  const record: MissionRecord = {
    missionId: id,
    chatRoomId: id,
    title: input.title,
    description: '보호자가 확인하고 있는 요청 미션이에요.',
    points: input.points,
    dueDate: input.dueDate,
    status: 'IN_PROGRESS',
    verification: null,
    retryReason: null,
    thumbnailUrl: null,
    createdAt: new Date().toISOString(),
  };
  requestedIds.add(id);
  requestedMissions.push(record);
  return record;
}

export const requestedIds = new Set<number>();
export const requestedMissions: MissionRecord[] = [];

export function toHomeMission(record: MissionRecord): ChildHomeMission {
  const { missionId, title, description, status, dueDate, thumbnailUrl } = record;
  return { missionId, title, description, status, dueDate, thumbnailUrl };
}

export function findMission(missionId: number) {
  return [...missions, ...requestedMissions].find((item) => item.missionId === missionId);
}

export function chatStatusOf(record: MissionRecord): ChildChatRoomStatus {
  if (requestedIds.has(record.missionId)) return 'REQUESTED';
  switch (record.status) {
    case 'RETRY':
      return 'NEEDS_FIX';
    case 'SUCCESS':
      return 'DONE';
    case 'FAILED':
      return 'FAILED';
    default:
      return 'WAITING';
  }
}

export const unreadByRoom = new Map<number, number>([
  [1, 1],
  [2, 2],
]);

const messagesByRoom = new Map<number, ChildChatMessage[]>();
let nextMessageId = 1000;

export function messagesOf(record: MissionRecord): ChildChatMessage[] {
  const existing = messagesByRoom.get(record.chatRoomId);
  if (existing) return existing;

  const base: ChildChatMessage[] = [
    { id: nextMessageId++, type: 'TEXT', sender: 'ME', text: '미션 받았어요!', sentAt: record.createdAt },
  ];
  if (record.status === 'RETRY') {
    base.push(
      { id: nextMessageId++, type: 'NOTICE', text: '미션 재도전 요청이 들어왔어요', sentAt: record.createdAt },
      {
        id: nextMessageId++,
        type: 'RETRY_REQUEST',
        reason: record.retryReason ?? '',
        photoUrl: record.verification?.photoUrl ?? null,
        sentAt: record.createdAt,
      },
    );
  }
  if (record.verification && record.status !== 'RETRY') {
    base.push(
      {
        id: nextMessageId++,
        type: 'NOTICE',
        highlight: '해이니',
        text: '가 미션을 인증했어요',
        sentAt: record.createdAt,
      },
      { id: nextMessageId++, type: 'PHOTO', sender: 'ME', photoUrl: record.verification.photoUrl, sentAt: record.createdAt },
      { id: nextMessageId++, type: 'TEXT', sender: 'GUARDIAN', text: '잘했어! 확인해볼게.', sentAt: record.createdAt },
    );
  }
  if (record.status === 'SUCCESS') {
    base.push({ id: nextMessageId++, type: 'REWARD', points: record.points, sentAt: record.createdAt });
  }
  messagesByRoom.set(record.chatRoomId, base);
  return base;
}

type NewMessage = ChildChatMessage extends infer M ? (M extends unknown ? Omit<M, 'id'> : never) : never;

export function pushMessage(record: MissionRecord, message: NewMessage) {
  const list = messagesOf(record);
  list.push({ ...message, id: nextMessageId++ } as ChildChatMessage);
}
