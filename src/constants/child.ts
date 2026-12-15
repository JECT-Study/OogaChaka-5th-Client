import type { ChildMissionFilter, ChildMissionStatus } from '@/types/child/types';

export const CHILD_HOME_MESSAGES = {
  sectionTitle: {
    ACTIVE: '진행중 미션',
    ALL: '전체 미션',
    ENDED: '종료된 미션',
  } satisfies Record<ChildMissionFilter, string>,
  filters: [
    { id: 'ACTIVE', label: '진행중' },
    { id: 'ALL', label: '전체' },
    { id: 'ENDED', label: '종료됨' },
  ] as { id: ChildMissionFilter; label: string }[],
  status: {
    IN_PROGRESS: '진행중',
    RETRY: '재도전',
    PENDING_APPROVAL: '승인 대기',
    SUCCESS: '성공',
    FAILED: '실패',
  } satisfies Record<ChildMissionStatus, string>,
  todayTitle: (count: number) => `오늘 미션 ${count}개`,
  todayDetail: (inProgress: number, retry: number, pending: number) =>
    `진행중 ${inProgress} · 재도전 ${retry} · 승인 대기 ${pending}`,
  xpLabel: 'XP',
  nextLevelHint: (level: number, remaining: number) =>
    `LV. ${level}까지 미션 ${remaining}개만 더!`,
  detailAction: '상세보기',
  dDay: 'D-DAY',
  empty: {
    ACTIVE: '진행중인 미션이 없어요',
    ALL: '아직 받은 미션이 없어요',
    ENDED: '종료된 미션이 없어요',
  } satisfies Record<ChildMissionFilter, string>,
  emptyDescription: '보호자가 미션을 보내면 여기에 보여요.',
  loadFailed: '홈 정보를 불러오지 못했어요.',
  retry: '다시 시도',
} as const;
