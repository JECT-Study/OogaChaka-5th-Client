import type { DropdownItem } from '@/components/common/Dropdown';
import type {
  ChildGrowthSummary,
  MissionRequestItem,
  MissionVerificationItem,
  MissionVerificationStatus,
  ParentHomeMissionItem,
  TodayMissionStats,
} from '@/types/mission/types';

export const MISSION_REQUEST_MESSAGES = {
  tabs: {
    verify: '미션 인증',
    requests: '미션 요청',
  },
  title: '요청 미션을 검토해주세요.',
  description: '인증 사진을 보고 반려 혹은 격려를 해줄 수 있어요.',
  sectionTitle: '전체 요청',
  pointLabel: '포인트',
  detailAction: '상세보기',
  emptyTitle: '요청된 미션이 없어요.',
  emptyDescription: '자녀가 새로운 미션을 제안하면 이곳에서 확인할 수 있어요.',
} as const;

export const MISSION_REQUEST_FILTERS: DropdownItem[] = [
  { id: 'PENDING', label: '대기중' },
  { id: 'APPROVED', label: '승인됨' },
  { id: 'REJECTED', label: '반려됨' },
  { id: 'ALL', label: '전체' },
];

export const MOCK_MISSION_REQUESTS: MissionRequestItem[] = [
  {
    requestId: 1,
    title: '강아지 산책 미션',
    points: 400,
    requestedAt: '10.25',
    status: 'PENDING',
  },
  {
    requestId: 2,
    title: '강아지 산책 미션',
    points: 400,
    requestedAt: '10.25',
    status: 'PENDING',
  },
  {
    requestId: 3,
    title: '강아지 산책 미션',
    points: 400,
    requestedAt: '10.25',
    status: 'PENDING',
  },
];

export const MISSION_VERIFY_MESSAGES = {
  title: '미션 인증을 검토해주세요.',
  description: '인증 사진을 보고 반려 혹은 격려를 해줄 수 있어요.',
  sectionTitle: '미션 전체',
  detailAction: '상세보기',
  emptyTitle: '검토할 미션 인증이 없어요.',
  emptyDescription: '자녀가 미션 인증 사진을 올리면 이곳에서 확인할 수 있어요.',
  status: {
    PENDING: '대기중',
    RETRY: '재도전',
    APPROVED: '완료함',
  } satisfies Record<MissionVerificationStatus, string>,
} as const;

export const MISSION_VERIFY_FILTERS: DropdownItem[] = [
  { id: 'ENDED', label: '종료됨' },
  { id: 'PENDING', label: '대기중' },
  { id: 'RETRY', label: '재도전' },
  { id: 'APPROVED', label: '완료함' },
  { id: 'ALL', label: '전체' },
];

export const MOCK_MISSION_VERIFICATIONS: MissionVerificationItem[] = [
  {
    verificationId: 1,
    title: '강아지 산책 미션',
    description: '설명',
    submittedAt: '10.25',
    thumbnailUrl: null,
    status: 'PENDING',
  },
  {
    verificationId: 2,
    title: '강아지 산책 미션',
    description: '설명',
    submittedAt: '10.25',
    thumbnailUrl: null,
    status: 'RETRY',
  },
  {
    verificationId: 3,
    title: '강아지 산책 미션',
    description: '설명',
    submittedAt: '10.25',
    thumbnailUrl: null,
    status: 'PENDING',
  },
  {
    verificationId: 4,
    title: '강아지 산책 미션',
    description: '설명',
    submittedAt: '10.25',
    thumbnailUrl: null,
    status: 'PENDING',
  },
];

export const PARENT_HOME_MESSAGES = {
  todayTitle: '오늘의 미션',
  completedLabel: '완료',
  incompleteLabel: '미완료',
  xpLabel: 'XP',
  requestSectionTitle: '요청 미션',
  incomingRequestLabel: '들어온 미션 요청',
  emptyRequestLabel: '들어온 미션 요청이 아직 없어요.',
  missionSectionTitle: '미션 전체',
  reviewBannerTitle: '검토할 미션',
  reviewBannerBadge: (count: number) => `${count}개의 새로운 소식`,
  emptyTitle: '콘텐츠가 비어있어요!',
  emptyDescription: '이 곳은 아직 비어있어요. 만들고싶은\n습관부터 차근차근 채워나가보아요.',
  createFirstMissionAction: '첫 미션 만들기',
} as const;

export const PARENT_HOME_MISSION_FILTERS: DropdownItem[] = [
  { id: 'ALL', label: '전체' },
  { id: 'ACTIVE', label: '진행중' },
  { id: 'ENDED', label: '종료됨' },
];

export const MOCK_TODAY_STATS: TodayMissionStats = {
  totalCount: 3,
  completedCount: 1,
  incompleteCount: 2,
};

export const MOCK_CHILD_GROWTH: ChildGrowthSummary = {
  childName: '해이니',
  characterStage: '아가 보리꼬리',
  characterImageUrl: '/images/chibi-borikkori.png',
  currentXp: 120,
  targetXp: 200,
  nextLevelHint: 'LV. 4까지 미션 4개만 더!',
};

export const MOCK_PARENT_HOME_MISSIONS: ParentHomeMissionItem[] = [
  {
    missionId: 1,
    badge: 'D-DAY',
    title: '학교 준비물 챙기기',
    description:
      '다롱이랑 율동공원 한바퀴 돌고오기야. 너무 멀리 갔다오지말고 추우니까 옷 껴입구 조심히 다녀와요',
    caption: '오후 3:10 · 완료 기준과 사진을 확인해요',
    status: 'ACTIVE',
  },
  {
    missionId: 2,
    badge: '사진 인증 · D-DAY',
    title: '학교 준비물 챙기기',
    description:
      '다롱이랑 율동공원 한바퀴 돌고오기야. 너무 멀리 갔다오지말고 추우니까 옷 껴입구 조심히 다녀와요',
    caption: '오후 3:10 · 완료 기준과 사진을 확인해요',
    status: 'ACTIVE',
  },
  {
    missionId: 3,
    badge: '사진 인증 · D-DAY',
    title: '학교 준비물 챙기기',
    description:
      '다롱이랑 율동공원 한바퀴 돌고오기야. 너무 멀리 갔다오지말고 추우니까 옷 껴입구 조심히 다녀와요',
    caption: '오후 3:10 · 완료 기준과 사진을 확인해요',
    status: 'ACTIVE',
  },
  {
    missionId: 4,
    badge: 'D-DAY',
    title: '학교 준비물 챙기기',
    description:
      '다롱이랑 율동공원 한바퀴 돌고오기야. 너무 멀리 갔다오지말고 추우니까 옷 껴입구 조심히 다녀와요',
    caption: '오후 3:10 · 완료 기준과 사진을 확인해요',
    status: 'ENDED',
  },
  {
    missionId: 5,
    badge: 'D-DAY',
    title: '학교 준비물 챙기기',
    description:
      '다롱이랑 율동공원 한바퀴 돌고오기야. 너무 멀리 갔다오지말고 추우니까 옷 껴입구 조심히 다녀와요',
    caption: '오후 3:10 · 완료 기준과 사진을 확인해요',
    status: 'ENDED',
  },
  {
    missionId: 6,
    badge: 'D-DAY',
    title: '학교 준비물 챙기기',
    description:
      '다롱이랑 율동공원 한바퀴 돌고오기야. 너무 멀리 갔다오지말고 추우니까 옷 껴입구 조심히 다녀와요',
    caption: '오후 3:10 · 완료 기준과 사진을 확인해요',
    status: 'ENDED',
  },
];
