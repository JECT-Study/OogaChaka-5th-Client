import dayjs, { type Dayjs } from 'dayjs';
import type {
  MissionChatChipFilter,
  MissionChatRoomItem,
  MissionRequestItem,
  MissionRequestStatus,
  MissionResponse,
  MissionStatus,
  MissionVerificationStatus,
  ParentHomeMissionItem,
  ParentHomeMissionProgressStatus,
  ParentHomeMissionStatus,
} from '@/types/mission/types';

const KOREAN_WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'] as const;

export function formatMissionDDay(endDate: string, baseDate: Dayjs = dayjs()): string {
  const target = dayjs(endDate).startOf('day');
  const today = baseDate.startOf('day');
  if (!target.isValid()) return '';

  const diff = target.diff(today, 'day');
  if (diff === 0) return 'D-DAY';
  if (diff > 0) return `D-${diff}`;
  return target.format('MM.DD');
}

export function formatShortDate(dateValue: string | null | undefined): string {
  if (!dateValue) return '';
  const parsed = dayjs(dateValue);
  return parsed.isValid() ? parsed.format('MM.DD') : '';
}

export function formatFullDotDate(dateValue: string | null | undefined): string {
  if (!dateValue) return '';
  const parsed = dayjs(dateValue);
  return parsed.isValid() ? parsed.format('YY.MM.DD') : '';
}

export function formatKoreanDateSeparator(dateValue: string | null | undefined): string {
  if (!dateValue) return '';
  const parsed = dayjs(dateValue);
  if (!parsed.isValid()) return '';
  const weekday = KOREAN_WEEKDAYS[parsed.day()];
  return `${parsed.month() + 1}월 ${parsed.date()}일 ${weekday}요일`;
}

export function formatKoreanTime(dateValue: string | Dayjs): string {
  const parsed = dayjs(dateValue);
  if (!parsed.isValid()) return '';
  const hour = parsed.hour();
  const period = hour < 12 ? '오전' : '오후';
  const displayHour = hour % 12 || 12;
  return `${period} ${displayHour}:${String(parsed.minute()).padStart(2, '0')}`;
}

export function toParentHomeMissionItem(
  mission: MissionResponse,
  selectedDate: Dayjs,
  today: Dayjs = dayjs(),
): ParentHomeMissionItem {
  const end = dayjs(mission.endDate).startOf('day');
  const isPastSelected = selectedDate.isBefore(today, 'day');
  const isExpired = end.isBefore(today.startOf('day'), 'day');
  const isEnded = mission.status === 'COMPLETED' || isPastSelected || isExpired;

  const status: ParentHomeMissionStatus = isEnded ? 'ENDED' : 'ACTIVE';

  let progressStatus: ParentHomeMissionProgressStatus;
  if (mission.status === 'COMPLETED') {
    progressStatus = 'SUCCESS';
  } else if (isEnded) {
    progressStatus = 'FAILED';
  } else if (mission.status === 'VERIFICATION_REQUESTED') {
    progressStatus = 'PENDING_APPROVAL';
  } else {
    progressStatus = 'IN_PROGRESS';
  }

  const badge = isPastSelected
    ? selectedDate.format('MM.DD')
    : formatMissionDDay(mission.endDate, today);

  const periodText = `${formatShortDate(mission.startDate)} ~ ${formatShortDate(mission.endDate)} · ${mission.rewardPoint.toLocaleString()}P`;

  return {
    missionId: mission.missionId,
    badge,
    title: mission.title,
    description: `${mission.rewardPoint.toLocaleString()}P · ${formatShortDate(mission.endDate)}까지`,
    caption: periodText,
    status,
    progressStatus,
  };
}

function mapVerificationStatus(status: MissionStatus): MissionVerificationStatus {
  if (status === 'COMPLETED') return 'APPROVED';
  if (status === 'REJECTED' || status === 'PROPOSAL_REJECTED') return 'RETRY';
  return 'PENDING';
}

function mapChatCategory(status: MissionStatus): MissionChatChipFilter {
  if (status === 'PROPOSED' || status === 'PROPOSAL_REJECTED') return 'REQUEST';
  if (status === 'COMPLETED') return 'ENDED';
  return 'IN_PROGRESS';
}

function buildRoomSubtitle(mission: MissionResponse): string {
  switch (mission.status) {
    case 'PROPOSED':
      return `${mission.rewardPoint.toLocaleString()}P · 미션 제안을 확인해 주세요.`;
    case 'PROPOSAL_REJECTED':
      return '반려된 미션 제안이에요.';
    case 'VERIFICATION_REQUESTED':
      return '자녀가 미션 인증을 보냈어요.';
    case 'REJECTED':
      return '재도전을 요청한 미션이에요.';
    case 'COMPLETED':
      return `미션 완료 · ${mission.rewardPoint.toLocaleString()}P 지급됨`;
    default:
      return `${mission.rewardPoint.toLocaleString()}P · ${formatShortDate(mission.endDate)}까지`;
  }
}

export function toMissionChatRoomItem(mission: MissionResponse): MissionChatRoomItem {
  return {
    chatRoomId: mission.missionId,
    missionId: mission.missionId,
    title: mission.title,
    lastMessage: buildRoomSubtitle(mission),
    updatedAt: formatShortDate(mission.endDate),
    thumbnailUrl: null,
    status: mapVerificationStatus(mission.status),
    category: mapChatCategory(mission.status),
    unreadCount:
      mission.status === 'VERIFICATION_REQUESTED' || mission.status === 'PROPOSED' ? 1 : 0,
  };
}

function mapRequestStatus(status: MissionStatus): MissionRequestStatus {
  if (status === 'PROPOSED') return 'PENDING';
  if (status === 'PROPOSAL_REJECTED') return 'REJECTED';
  return 'APPROVED';
}

export function toMissionRequestItem(mission: MissionResponse): MissionRequestItem {
  return {
    requestId: mission.missionId,
    title: mission.title,
    description: `${mission.rewardPoint.toLocaleString()}P · ${formatShortDate(mission.endDate)}까지`,
    points: mission.rewardPoint,
    requestedAt: formatShortDate(mission.startDate),
    status: mapRequestStatus(mission.status),
  };
}
