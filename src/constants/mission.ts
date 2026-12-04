import type { DropdownItem } from '@/components/common/Dropdown';
import type {
  MissionRequestItem,
  MissionVerificationItem,
  MissionVerificationStatus,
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
