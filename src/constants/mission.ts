import type { DropdownItem } from '@/components/common/Dropdown';
import type {
  ChildGrowthSummary,
  MissionChatChipFilter,
  MissionChatRoomItem,
  MissionProposalDetail,
  MissionRequestItem,
  MissionVerificationItem,
  MissionVerificationStatus,
  ParentHomeMissionItem,
  ParentHomeMissionProgressStatus,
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
    description: '설명 텍스트가 들어가는 자리로 미션 내용이 적혀있습니다.',
    points: 400,
    requestedAt: '10.25',
    status: 'PENDING',
  },
  {
    requestId: 2,
    title: '강아지 산책 미션',
    description: '설명 텍스트가 들어가는 자리로 미션 내용이 적혀있습니다.',
    points: 400,
    requestedAt: '10.25',
    status: 'PENDING',
  },
  {
    requestId: 3,
    title: '강아지 산책 미션',
    description: '설명 텍스트가 들어가는 자리로 미션 내용이 적혀있습니다.',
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

export const MISSION_CHAT_MESSAGES = {
  pageTitle: '미션 채팅',
  allSectionTitle: '전체',
  requestSectionTitle: '요청 미션',
  reviewBannerTitle: '검토할 미션',
  reviewBannerBadge: (count: number) => `${count}개의 새로운 소식`,
  emptyChatTitle: '진행 중인 미션 채팅이 없어요.',
  emptyChatDescription: '자녀가 미션 인증을 보내면 이곳에서 대화를 나눌 수 있어요.',
  emptyRequestTitle: '요청된 미션이 없어요.',
  emptyRequestDescription: '자녀가 새로운 미션을 제안하면 이곳에서 확인할 수 있어요.',
  status: {
    PENDING: '대기중',
    RETRY: '반려됨',
    APPROVED: '완료함',
  } satisfies Record<MissionVerificationStatus, string>,
} as const;

export const MISSION_CHAT_CHIPS: { id: MissionChatChipFilter; label: string }[] = [
  { id: 'IN_PROGRESS', label: '진행중' },
  { id: 'REQUEST', label: '요청' },
  { id: 'ENDED', label: '종료됨' },
];

export const MISSION_CHAT_SORT_OPTIONS: DropdownItem[] = [
  { id: 'REGISTERED', label: '등록순' },
  { id: 'LATEST', label: '최신순' },
];

export const MISSION_CHAT_REQUEST_FILTERS: DropdownItem[] = [
  { id: 'PENDING', label: '진행중' },
  { id: 'APPROVED', label: '승인됨' },
  { id: 'REJECTED', label: '반려됨' },
  { id: 'ALL', label: '전체' },
];

export const MOCK_MISSION_CHAT_ROOMS: MissionChatRoomItem[] = [
  {
    chatRoomId: 1,
    missionId: 1,
    title: '강아지 산책 미션',
    lastMessage: '면적은 성긴 문의를 지키고 목표보다 굵은 판단을 간추립니다.',
    updatedAt: '10.25',
    thumbnailUrl: null,
    status: 'PENDING',
    category: 'IN_PROGRESS',
    unreadCount: 1,
  },
  {
    chatRoomId: 2,
    missionId: 2,
    title: '강아지 산책 미션',
    lastMessage: '면적은 성긴 문의를 지키고 목표보다 굵은 판단을 간추립니다.',
    updatedAt: '10.25',
    thumbnailUrl: null,
    status: 'PENDING',
    category: 'IN_PROGRESS',
    unreadCount: 0,
  },
  {
    chatRoomId: 3,
    missionId: 3,
    title: '강아지 산책 미션',
    lastMessage: '면적은 성긴 문의를 지키고 목표보다 굵은 판단을 간추립니다.',
    updatedAt: '10.25',
    thumbnailUrl: null,
    status: 'PENDING',
    category: 'IN_PROGRESS',
    unreadCount: 0,
  },
  {
    chatRoomId: 4,
    missionId: 4,
    title: '강아지 산책 미션',
    lastMessage: '이번 주 미션으로 이거 제안해요!',
    updatedAt: '10.25',
    thumbnailUrl: null,
    status: 'PENDING',
    category: 'REQUEST',
    unreadCount: 1,
  },
  {
    chatRoomId: 5,
    missionId: 5,
    title: '학교 준비물 챙기기',
    lastMessage: '인증이 완료되어 포인트가 지급되었어요.',
    updatedAt: '10.24',
    thumbnailUrl: null,
    status: 'APPROVED',
    category: 'ENDED',
    unreadCount: 0,
  },
];

export const MISSION_CHAT_ROOM_MESSAGES = {
  pageTitle: '미션 채팅',
  dueDateLabel: '12.28까지',
  statusPending: '확인 대기',
  statusApproved: '완료함',
  statusInProgress: '진행 중',
  dateSeparator: '12월 3일 목요일',
  verifyNoticeSuffix: '가 미션을 인증했어요',
  proposalNoticeSuffix: '가 미션을 제안했어요',
  captureBadgeLabel: '직접 촬영함',
  verifyCard: {
    title: '미션 인증 확인',
    description: '인증 사진을 확인하고 미션 결과를 자녀에게 알려주세요!',
  },
  proposalCard: {
    title: '요청 미션 확인',
    description: '미션 내용을 확인하고 미션 진행 여부를 결정해주세요.',
  },
  feedbackAction: '피드백하기',
  approveAction: '승인하기',
  approvedAction: '승인 완료',
  approveModal: {
    title: '이 인증을 승인할까요?',
    description: '승인하면 미션이 완료되고\n포인트와 경험치가 자동 지급돼요.',
    cancelLabel: '취소하기',
    confirmLabel: '승인하기',
  },
  proposalApproveModal: {
    title: '이 미션 제안을 승인할까요?',
    description: '승인하면 미션이 등록되고\n자녀에게 알림이 가요.',
    cancelLabel: '취소하기',
    confirmLabel: '승인하기',
  },
  proposalApproveSuccess: '미션 제안을 승인했어요! 자녀에게 알림이 전송됐어요.',
  rewardCard: {
    title: '미션을 완료했어요!',
    description: '포인트와 경험치가 지급됐어요.',
    points: 500,
  },
  approveSuccess: '미션을 승인했어요! 포인트와 경험치가 지급됐어요.',
  composerPlaceholder: '메시지를 입력해 주세요',
} as const;

export const MISSION_VERIFY_DETAIL_MESSAGES = {
  pageTitle: '인증 상세',
  title: '미션 인증을 검토해주세요.',
  description: '인증 사진을 보고 반려 혹은 격려를 해줄 수 있어요.',
  photoSectionTitle: '미션 사진',
  dateSectionTitle: '인증 날짜',
  messageSectionTitle: '자녀가 보낸 메시지',
  defaultDate: '26.12.28',
  defaultChildMessage: '인증 잘 했지요 메시지~',
  retryAction: '재도전 사유 작성',
  approveAction: '승인하기',
  approveModal: {
    title: '이 인증을 승인할까요?',
    description: '승인하면 미션이 완료되고\n포인트와 경험치가 자동 지급돼요.',
    cancelLabel: '취소하기',
    confirmLabel: '승인하기',
  },
  proposalApproveModal: {
    title: '이 미션 제안을 승인할까요?',
    description: '승인하면 미션이 등록되고\n자녀에게 알림이 가요.',
    cancelLabel: '취소하기',
    confirmLabel: '승인하기',
  },
  proposalApproveSuccess: '미션 제안을 승인했어요! 자녀에게 알림이 전송됐어요.',
  approveSuccess: '인증을 승인했어요! 포인트와 경험치가 지급됐어요.',
} as const;

export const MISSION_VERIFY_RETRY_MESSAGES = {
  pageTitle: '재도전 요청',
  title: '인증에서 보완할 점을 알려주세요.',
  description: '다시 촬영할 부분을 구체적으로 적어주세요.',
  panelTitle: '미션',
  fieldLabel: '재도전 사유 (필수)',
  placeholder: '다시 촬영할 부분을 구체적으로 적어주세요.',
  clearAction: '지우기',
  helperText: '기존 마감까지 다시 인증할 수 있어요.',
  requiredError: '재도전 사유를 입력해 주세요.',
  maxLength: 800,
  submitAction: '재도전 요청 보내기',
  submitSuccess: '자녀에게 재도전 요청을 보냈어요!',
} as const;

export const MISSION_PROPOSAL_MESSAGES = {
  detail: {
    pageTitle: '미션 제안 상세',
    childMessageSectionTitle: '자녀가 보낸 메시지',
    rejectAction: '반려하기',
    approveAction: '승인하기',
    approveModal: {
      title: '이 미션 제안을 승인할까요?',
      description: '승인하면 미션이 등록되고\n자녀에게 알림이 가요.',
      cancelLabel: '취소하기',
      confirmLabel: '승인하기',
    },
    acceptSuccess: '미션 제안을 승인했어요!',
    loading: '미션 제안 정보를 불러오는 중이에요.',
  },
  feedback: {
    pageTitle: '제안 피드백',
    tabs: {
      revision: '수정 요청',
      reject: '제안 반려',
    },
    revisionTitle: '제안을 어떻게 바꾸면 좋을까요?',
    revisionDescription: '바꿨으면 하는 내용을 자녀에게 알려주세요.',
    rejectTitle: '제안을 반려하는 이유를 알려주세요.',
    rejectDescription: '작성한 내용은 자녀에게 전달돼요.',
    panelTitle: '미션',
    fieldLabel: '피드백',
    placeholder: '이번 주에는 어려울 것 같은데 주말은 어때?',
    clearAction: '지우기',
    helperText: '피드백 작성 후 아래 버튼을 눌러 전송해 주세요.',
    rejectRequiredError: '반려 사유는 공백으로 제출할 수 없어요.',
    revisionRequiredError: '수정 요청 내용을 입력해 주세요.',
    submitAction: '피드백 보내기',
    requestRevisionSuccess: '자녀에게 수정 요청을 보냈어요!',
    rejectSuccess: '미션 제안을 반려했어요.',
    maxLength: 800,
    loading: '피드백 화면을 불러오는 중이에요.',
  },
} as const;

export const MOCK_MISSION_PROPOSAL_DETAIL: MissionProposalDetail = {
  requestId: 1,
  title: '다롱이 밥 챙겨주기',
  points: 400,
  dDayLabel: 'D-3',
  description:
    '정해진 양의 사료와 깨끗한 물을 챙겨주세요.\n완료 후 밥그릇과 물그릇이 함께 보이도록\n사진을 찍어 인증해요.',
  caption: '오후 3:10 · 완료 기준과 사진을 확인해요',
  childName: '해이니',
  childMessage: '이번주 미션은 이거 할래요오',
};

export const MISSION_REGISTER_MESSAGES = {
  pageTitle: '미션 등록',
  title: '자녀의 미션을 만들어요.',
  descriptionSuffix: '가 미션을 달성하면 경험치를 받을 수 있어요!',
  fields: {
    title: {
      label: '미션명',
      placeholder: '내일 준비물 챙기기',
      helperText: '미션명은 쉽고 간단하게 설정하는 게 좋아요.',
    },
    points: {
      label: '포인트',
      placeholder: '포인트 수량을 설정해주세요.',
      helperText: '포인트는 난이도에 따라 (상-중-하:300-200-100)이 적당해요',
    },
    dueDate: {
      label: '마감 날짜',
      suffix: '까지',
    },
    message: {
      label: '자녀에게 메시지',
      placeholder: '준비물을 모두 챙기고 사진으로 보여주세요.',
      helperText: '덧붙일 내용이 있다면 적어주세요.',
      maxLength: 400,
    },
  },
  validation: {
    requiredMissing: '미션명, 포인트와 마감 날짜는 꼭 채워줘야 해요.',
  },
  submitAction: '미션 등록하기',
  submitSuccess: '미션을 등록했어요!',
} as const;

export const MISSION_DETAIL_MESSAGES = {
  pageTitle: '미션 상세',
  menuEdit: '수정하기',
  menuDelete: '삭제하기',
  completionCriteriaTitle: '완료 기준',
  completionCriteriaDescription: '미션을 수행하는 도중 사진을 찍어 인증해주면 미션 완료입니다!',
  chatAction: '미션 채팅 보기',
  deleteModal: {
    title: '이 미션을 삭제할까요?',
    description: '삭제하면 자녀의 미션 목록에서도\n사라지고 되돌릴 수 없어요.',
    cancelLabel: '취소하기',
    confirmLabel: '삭제하기',
  },
  deleteSuccess: '미션을 삭제했어요.',
} as const;

export const MISSION_EDIT_MESSAGES = {
  pageTitle: '미션 수정',
  title: '자녀의 미션을 수정해요.',
  submitAction: '저장하기',
  submitSuccess: '미션을 수정했어요!',
  messagePlaceholder: '텍스트를 입력해주세요.',
  leaveModal: {
    title: '변경된 사항이 있어요',
    description:
      '수정하면서 변경된 사항이 있어요. 지금 이 페이지를 나가면 변경한 미션 내용이 저장되지 않아요.',
    leaveLabel: '수정 그만두기',
    stayLabel: '계속 수정하기',
  },
} as const;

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
  detailAction: '상세보기',
  progressStatus: {
    IN_PROGRESS: '진행중',
    PENDING_APPROVAL: '승인 대기',
    SUCCESS: '성공',
    FAILED: '실패',
  } satisfies Record<ParentHomeMissionProgressStatus, string>,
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
    progressStatus: 'IN_PROGRESS',
  },
  {
    missionId: 2,
    badge: 'D-DAY',
    title: '학교 준비물 챙기기',
    description:
      '다롱이랑 율동공원 한바퀴 돌고오기야. 너무 멀리 갔다오지말고 추우니까 옷 껴입구 조심히 다녀와요',
    caption: '오후 3:10 · 완료 기준과 사진을 확인해요',
    status: 'ACTIVE',
    progressStatus: 'PENDING_APPROVAL',
  },
  {
    missionId: 3,
    badge: 'D-DAY',
    title: '학교 준비물 챙기기',
    description:
      '다롱이랑 율동공원 한바퀴 돌고오기야. 너무 멀리 갔다오지말고 추우니까 옷 껴입구 조심히 다녀와요',
    caption: '오후 3:10 · 완료 기준과 사진을 확인해요',
    status: 'ACTIVE',
    progressStatus: 'PENDING_APPROVAL',
  },
  {
    missionId: 4,
    badge: '12.12',
    title: '학교 준비물 챙기기',
    description:
      '다롱이랑 율동공원 한바퀴 돌고오기야. 너무 멀리 갔다오지말고 추우니까 옷 껴입구 조심히 다녀와요',
    caption: '오후 3:10 · 완료 기준과 사진을 확인해요',
    status: 'ENDED',
    progressStatus: 'SUCCESS',
  },
  {
    missionId: 5,
    badge: '12.12',
    title: '학교 준비물 챙기기',
    description:
      '다롱이랑 율동공원 한바퀴 돌고오기야. 너무 멀리 갔다오지말고 추우니까 옷 껴입구 조심히 다녀와요',
    caption: '오후 3:10 · 완료 기준과 사진을 확인해요',
    status: 'ENDED',
    progressStatus: 'FAILED',
  },
  {
    missionId: 6,
    badge: '12.12',
    title: '학교 준비물 챙기기',
    description:
      '다롱이랑 율동공원 한바퀴 돌고오기야. 너무 멀리 갔다오지말고 추우니까 옷 껴입구 조심히 다녀와요',
    caption: '오후 3:10 · 완료 기준과 사진을 확인해요',
    status: 'ENDED',
    progressStatus: 'SUCCESS',
  },
];
