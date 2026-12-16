import type { ChildChatRoomStatus, ChildChatTab, ChildMissionSort } from '@/types/child/mission';

export const CHILD_MISSION_MESSAGES = {
  pageTitle: '미션',
  chatButton: '미션 채팅',
  todayTitle: '오늘의 미션',
  completed: '완료',
  incomplete: '미완료',
  pointChip: '포인트',
  points: (points: number) => `${points}P`,
  requestTitle: '미션 요청',
  requestAll: '전체',
  requestDescription: '자유롭게 원하는 미션을 요청해보세요!',
  requestAction: '미션 요청하기',
  listTitle: '진행중 미션',
  sorts: [
    { id: 'LATEST', label: '최신순' },
    { id: 'DUE', label: '마감순' },
  ] as { id: ChildMissionSort; label: string }[],
  emptyToday: '오늘 받은 미션이 없어요',
  emptyList: '진행중인 미션이 없어요',
  emptyDescription: '보호자가 미션을 보내면 여기에 보여요.',
  loadFailed: '미션을 불러오지 못했어요.',
  retry: '다시 시도',
} as const;

export const CHILD_MISSION_DETAIL_MESSAGES = {
  pageTitle: '미션 상세',
  criteriaTitle: '완료 기준',
  criteriaDescription: '미션을 수행하는 도중 사진을 찍어 인증해주면 미션 완료입니다!',
  dueTime: (time: string) => `${time} · 완료 기준과 사진을 확인해요`,
  verify: '인증하기',
  viewVerification: '인증 내용 보기',
  viewResult: '결과 보기',
  retry: '다시 인증하기',
  notFound: '미션을 찾을 수 없어요.',
} as const;

export const CHILD_MISSION_REQUEST_MESSAGES = {
  pageTitle: '미션 요청',
  title: '원하는 미션을 요청해요.',
  descriptionSuffix: '가 미션을 달성하면 경험치를 받을 수 있어요!',
  fields: {
    title: {
      label: '미션명',
      placeholder: '미션명을 설정해주세요.',
      helperText: '미션명은 쉽고 간단하게 설정하는 게 좋아요.',
    },
    points: {
      label: '포인트',
      placeholder: '포인트 수량을 설정해주세요.',
      helperText: '포인트는 난이도에 따라 (상-중-하:300-200-100)이 적당해요',
    },
    dueDate: { label: '마감 날짜', placeholder: '날짜를 선택해주세요.', suffix: '까지' },
    message: {
      label: '보호자에게 메시지',
      placeholder: '보호자에게 하고 싶은 말을 적어주세요.',
      helperText: '덧붙일 내용이 있다면 적어주세요.',
      maxLength: 400,
    },
  },
  requiredMissing: '미션명, 포인트와 마감 날짜는 꼭 채워줘야 해요.',
  submit: '요청하기',
  submitFailed: '미션 요청을 보내지 못했어요. 다시 시도해 주세요.',
  sentTitle: '미션 요청을 보냈어요!',
  sentDescription:
    '미션 요청을 무사히 전달하고 왔어요. 보호자가 함께 정해줄 때까지 잠시만 기다려주세요.',
  sentAction: '미션 채팅으로',
} as const;

export const CHILD_VERIFY_MESSAGES = {
  pageTitle: '미션 인증',
  createTitle: '미션 인증을 해볼까요?',
  createDescription: '미션을 하는 순간을 사진으로 남겨 인증해주세요.',
  editTitle: '인증한 내용을 수정할 수 있어요',
  editDescription: '보호자가 승인하기 전까지 사진과 메시지를 바꿀 수 있어요.',
  photoLabel: '미션 사진',
  editPhoto: '사진 편집',
  photoAriaLabel: '미션 사진 촬영',
  dateLabel: '인증 날짜',
  messageLabel: '보호자에게 메시지',
  messagePlaceholder: '보호자에게 하고 싶은 말을 적어주세요.',
  messageHelper: '덧붙일 내용이 있다면 적어주세요.',
  messageMaxLength: 400,
  submit: '인증하기',
  save: '저장하기',
  edit: '수정하기',
  requiredMissing: '사진, 포인트와 종료 날짜는 꼭 채워줘야 해요.',
  captureFailed: '사진을 찍지 못했어요. 다시 촬영해 주세요.',
  uploadFailed: '사진을 올리지 못했어요. 다시 시도해 주세요.',
  saved: '인증 내용을 수정했어요.',
  cameraGuide: {
    title: '할 일을 사진으로 인증해요',
    description:
      '우가차차에서 직접 찍은 사진만 사용할 수 있어요. 얼굴, 이름표, 학교 이름, 집 주소가 나오지 않게 찍어요.',
    later: '나중에',
    confirm: '카메라 사용하기',
  },
  cameraDenied: {
    title: '카메라 권한이 필요해요',
    description: '기기 설정에서 카메라 접근을 허용하면 직접 촬영할 수 있어요.',
    cancel: '취소하기',
    confirm: '설정으로 이동',
    howTo: '브라우저 주소창 옆 자물쇠 아이콘에서 카메라 권한을 허용해 주세요.',
  },
  doneTitle: '인증 완료했어요!',
  doneDescription:
    '보호자가 확인하고 있어요. 보호자 승인 후 포인트를 모을 수 있어요. 조금만 기다려주세요!',
  doneAction: '미션 목록으로',
} as const;

export const CHILD_RESULT_MESSAGES = {
  rewardPageTitle: '미션 완료',
  rewardHeadline: '미션 완료!',
  rewardSummary: (title: string) => `${title} · 완료`,
  rewardDetail: (points: number) => `${points}P와 경험치가 지급되었어요.`,
  rewardAction: '채팅으로 돌아가기',
  failedPageTitle: '미완료 결과',
  failedHeadline: '이번 미션은 미완료예요',
  failedSummary: (title: string) => `${title} · 미완료`,
  failedDetail: '마감 후 인증이 부족해 미션이 종료되었어요.',
  failedAction: '돌아가기',
  retryPageTitle: '재도전 요청',
  retryHeadline: '미션 인증에 재도전해봐요!',
  retryDescription: '기존 마감 기한까지 다시 인증해 주세요.',
  retryMissionLabel: '미션',
  retryMissionValue: (points: number, dDay: string) => `${points}P · ${dDay}`,
  retryReasonLabel: '재도전 요청 이유',
  retryAction: '다시 인증하기',
} as const;

export const CHILD_CHAT_MESSAGES = {
  pageTitle: '미션 채팅',
  tabs: [
    { id: 'IN_PROGRESS', label: '진행중' },
    { id: 'REQUEST', label: '요청' },
    { id: 'ENDED', label: '종료됨' },
  ] as { id: ChildChatTab; label: string }[],
  filterAll: '전체',
  sorts: [
    { id: 'REGISTERED', label: '등록순' },
    { id: 'LATEST', label: '최신순' },
  ] as { id: string; label: string }[],
  reviewTitle: '검토할 미션',
  reviewBadge: (count: number) => `${count}개의 새로운 소식`,
  status: {
    WAITING: '대기중',
    NEEDS_FIX: '보완 필요',
    DONE: '완료',
    FAILED: '미완료',
    REQUESTED: '요청중',
  } satisfies Record<ChildChatRoomStatus, string>,
  empty: '아직 채팅이 없어요',
  dueSuffix: '까지',
  guardian: '보호자',
  retryCardTitle: '재도전 요청',
  retryCardAction: '다시 인증하기',
  verifiedNotice: '가 미션을 인증했어요',
  rewardTitle: '미션을 완료했어요!',
  rewardDescription: '포인트와 경험치가 지급됐어요.',
  rewardAmount: (points: number) => `${points} 획득`,
  directPhoto: '직접 촬영함',
  inputPlaceholder: '메시지를 입력해 주세요',
  send: '보내기',
  camera: '사진 찍기',
  sendFailed: '메시지를 보내지 못했어요.',
  photoPageTitle: '사진 메시지',
  photoHeadline: '방금 찍은 사진을 확인해요',
  photoCaption: (time: string) => `${time} · 직접 촬영`,
  retake: '다시 촬영하기',
  sendPhoto: '사진 보내기',
  loadFailed: '채팅을 불러오지 못했어요.',
} as const;

export const CHILD_SETTINGS_MESSAGES = {
  pageTitle: '설정',
  menu: [
    { id: 'account', label: '계정 관리' },
    { id: 'notifications', label: '알림 설정' },
    { id: 'notices', label: '공지사항' },
    { id: 'service', label: '서비스 정보' },
    { id: 'app', label: '앱 정보' },
  ],
  preparing: '준비 중인 메뉴예요.',
  accountTitle: '계정 관리',
  loginInfoTitle: '로그인 정보',
  loginInfoDescription: '가입한 계정으로 연결되어 있어요.',
  inviteLogin: '초대 코드로 연결된 계정이에요.',
  providerAccount: (provider: string, account: string) => `${provider} 계정 : ${account}`,
  linkedSection: '연결된 계정 정보',
  emailSection: '계정 이메일',
  familyManage: '가족 연결 관리',
  logout: '로그아웃',
  logoutDialog: {
    title: '로그아웃 할까요?',
    description: '이 기기에서 로그아웃해요. 다시 로그인하면 얼마든지 계속 이용할 수 있어요.',
    cancel: '취소하기',
    confirm: '로그아웃하기',
  },
  familyTitle: '가족 연결 관리',
  guardianProfile: (name: string, relation: string) => `${name} · ${relation}`,
  guardianRelation: '보호자',
  viewProfile: '프로필 보기',
  familyConnectTitle: '가족 연결',
  familyConnectDescription: '연결된 가족과 미션과 보상을 함께 관리해요.',
  guardianConsent: '보호자 동의 확인',
  loadFailed: '설정 정보를 불러오지 못했어요.',
} as const;

export const CHILD_GUIDE_MESSAGES = {
  title: '우가차차에 온 걸 환영해!',
  description: '함께 시작하기 전에 꼭 알아두면 좋아요.',
  items: [
    {
      title: '할 일을 하고 보상을 받아요',
      body: '보호자가 보낸 할 일을 하고 사진으로 인증하면 포인트와 경험치를 받아요.',
    },
    {
      title: '사진은 직접 찍어서 보내요',
      body: '우가차차에서 직접 찍은 사진만 사용할 수 있어요. 얼굴, 이름표, 학교 이름, 집 주소는 나오지 않게 조심해요.',
    },
    {
      title: '내 정보는 누가 볼 수 있나요?',
      body: '내가 보낸 사진과 메시지는 연결된 보호자만 볼 수 있어요.',
    },
    {
      title: '캐릭터를 키워요',
      body: '미션을 완료할수록 캐릭터가 자라고, 가챠로 소품을 모을 수 있어요.',
    },
    {
      title: '도움이 필요하면 알려줘요',
      body: '어려운 일이 있으면 미션 채팅으로 보호자에게 이야기해요.',
    },
  ],
  next: '다음',
} as const;

export const CHILD_RESULT_IMAGES: { reward: string | null; failed: string | null } = {
  reward: null,
  failed: null,
};
