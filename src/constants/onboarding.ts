// 보호자 온보딩 6단계 기준 (C03 → C04 → C05 → C06 → C07 → 완료), 자녀 C08은 3/6
export const ONBOARDING_PROGRESS = {
  account: 1 / 6,
  childProfile: 2 / 6,
  inviteShare: 3 / 6,
  invite: 4 / 6,
  inviteWaiting: 5 / 6,
  inviteCode: 3 / 6,
} as const;

export const ONBOARDING_MESSAGES = {
  brand: {
    name: '우가차차',
    slogan: '우리 가치 차근차근,\n나란히 걸어가자',
  },
  start: {
    parentDivider: '보호자',
    childDivider: '자녀',
    parentAction: '바로 시작하기',
    childAction: '초대 코드로 시작하기',
  },
  signup: {
    nudge: '10초만에 가입하기',
    kakao: '카카오로 시작하기',
    naver: '네이버로 시작하기',
    google: '구글로 시작하기',
  },
  topBar: {
    back: '이전',
    skip: 'SKIP',
    cancel: '취소',
    next: '다음',
  },
  account: {
    title: '계정 설정',
    photoLabel: '프로필 사진',
    photoAriaLabel: '프로필 사진 선택',
    nicknameLabel: '닉네임',
    nicknamePlaceholder: '보호자의 닉네임을 설정해주세요.',
    nicknameHelper: '닉네임은 2~8자, 영어/한글/숫자만 가능합니다.',
    termsAgreement: '(필수) 서비스 이용약관 및 개인정보처리방침에 동의합니다',
    marketingAgreement: '(선택) 마케팅 수신 동의합니다',
    submit: '다음',
  },
  childProfile: {
    title: '자녀 프로필 생성',
    nicknamePlaceholder: '자녀의 닉네임을 설정해주세요.',
    notices: [
      '실명 대신 집에서 부르는 애칭이나 별명으로 입력해주세요.',
      '실명, 전화번호, 학교명 등 개인정보 입력은 금지됩니다.',
    ],
    submit: '자녀 초대하기',
  },
  inviteShare: {
    title: '자녀 초대',
    editNicknameAriaLabel: '자녀 닉네임 수정',
    nicknameInputAriaLabel: '자녀 닉네임',
    changePhoto: '프로필 이미지 변경',
    codeLabel: '가족 초대 링크',
    codeAriaLabel: (code: string) => `초대 코드 ${code.split('').join(' ')}`,
    copyAriaLabel: '초대 코드 복사',
    copied: '초대 코드를 복사했어요.',
    copyFailed: '초대 코드를 복사하지 못했어요.',
    expiryNotice: '이 코드는 5분 후에 만료됩니다.',
    expired: '코드가 만료되었어요. 초대 코드를 재생성해 주세요.',
    issuing: '초대 코드를 만드는 중이에요.',
    regenerate: '초대 코드 재생성',
    regenerated: '새 초대 코드를 만들었어요.',
    share: '초대 링크 공유',
    profileUpdated: '자녀 프로필을 수정했어요.',
  },
  profileImage: {
    tooLarge: '사진 용량은 최대 5MB까지 올릴 수 있어요.',
    unsupported: 'JPEG, PNG, WebP 형식의 사진만 올릴 수 있어요.',
  },
  invite: {
    title: '자녀를 초대해 연결해요',
    description: '아직 자녀가 가입하지 않았어요. 자녀를 초대해\n할 일 관리를 시작해 보세요!',
    shareTitle: '우가차차 가족 초대',
    shareText: (code: string) => `우가차차에서 함께 미션을 시작해요! 초대 코드: ${code}`,
    copied: '초대 링크를 복사했어요. 자녀에게 보내 주세요!',
  },
  waiting: {
    title: '연결을 기다리는 중이에요',
    description: '아이 계정이 연결되면 미션을 시작할 수 있어요!',
    steps: {
      sent: '초대 링크 전송 완료',
      waiting: '아이의 접속을 기다리는 중···',
      connected: '가족 계정 연결 완료',
    },
    expired: '초대가 만료되었어요. 다시 초대해 주세요.',
    canceled: '초대를 취소했어요.',
  },
  inviteCode: {
    title: '초대 코드 입력',
    label: '가족 초대 링크',
    inputAriaLabel: '6자리 초대 코드',
    expiryNotice: '이 코드는 5분 후에 만료됩니다.',
    submit: '완료',
    success: '인증을 성공적으로 완료했어요!',
  },
  connectedModal: {
    title: '가족 계정이 연결되었어요!',
    description: '이제 연결된 계정과 함께 첫 미션을 만들고, 수행부터 인증까지 힘내봐요!',
    action: '미션 목록으로',
  },
  home: {
    emptyTitle: '콘텐츠가 비어있어요!',
    emptyDescription: '이 곳은 아직 비어있어요. 만들고싶은\n습관부터 차근차근 채워나가보아요.',
    emptyAction: '첫 미션 만들기',
    requestTitle: '요청 미션',
    requestEmpty: '들어온 미션 요청이 아직 없어요.',
  },
} as const;

export const AUTH_ERROR_MESSAGES: Record<string, string> = {
  AUTH_SOCIAL_LOGIN_FAILED: '소셜 로그인에 실패했어요. 다시 시도해 주세요.',
  INVALID_SOCIAL_LOGIN_REQUEST: '로그인 요청이 올바르지 않아요. 다시 시도해 주세요.',
  AUTH_TOKEN_EXPIRED: '로그인이 만료되었어요. 다시 로그인해 주세요.',
  AUTH_TOKEN_INVALID: '로그인 정보가 올바르지 않아요. 다시 로그인해 주세요.',
  UNAUTHORIZED: '로그인이 필요해요. 다시 로그인해 주세요.',
};

const IMAGE_ERROR_MESSAGES: Record<string, string> = {
  INVALID_IMAGE: '올바른 이미지 파일이 아니에요. 다른 사진을 선택해 주세요.',
  IMAGE_TOO_LARGE: '사진 용량은 최대 5MB까지 올릴 수 있어요.',
  UNSUPPORTED_MEDIA_TYPE: 'JPEG, PNG, WebP 형식의 사진만 올릴 수 있어요.',
};

export const USER_ERROR_MESSAGES: Record<string, string> = {
  ...AUTH_ERROR_MESSAGES,
  ...IMAGE_ERROR_MESSAGES,
  INVALID_NICKNAME: '닉네임은 2~8자, 영어/한글/숫자만 가능합니다.',
  TERMS_NOT_AGREED: '필수 약관에 동의해 주세요.',
};

export const FAMILY_ERROR_MESSAGES: Record<string, string> = {
  ...AUTH_ERROR_MESSAGES,
  ...IMAGE_ERROR_MESSAGES,
  INVALID_NICKNAME: '닉네임은 2~8자, 영어/한글/숫자만 가능합니다.',
  INVALID_CHILD_ID: '자녀 프로필 정보가 올바르지 않아요.',
  CHILD_NOT_FOUND: '자녀 프로필을 찾을 수 없어요. 다시 만들어 주세요.',
  INVALID_INVITE_CODE: '6자리 숫자 코드를 입력해 주세요.',
  INVALID_INVITATION_ID: '유효하지 않은 초대 정보예요.',
  INVITATION_NOT_FOUND: '존재하지 않는 초대 코드예요. 코드를 다시 확인해 주세요.',
  INVITATION_EXPIRED: '만료된 초대 코드예요. 보호자에게 새 코드를 요청해 주세요.',
  INVITATION_ALREADY_USED: '이미 사용된 초대 코드예요.',
};
