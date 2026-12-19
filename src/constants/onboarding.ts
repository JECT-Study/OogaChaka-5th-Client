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
    title: '보호자 프로필을 만들어요',
    description: '자녀 계정과 서비스를 공유하는 보호자 계정이에요.',
    editPhoto: '사진 편집',
    defaultProfile: '기본 프로필 선택',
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
    title: '자녀 프로필을 만들어요',
    description: '실명 대신 집에서 부르는 애칭을 사용해 주세요.',
    changePhoto: '프로필 사진 변경',
    nicknamePlaceholder: '2~8자 입력',
    notice: '연결하면 해당 기기에서 자녀 프로필과 할 일 및 보상 기능을 이용할 수 있어요.',
    connect: '연결하기',
    cancel: '취소',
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
    expiryNotice: '이 코드는 발급 후 48시간이 지나면 만료됩니다.',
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
    codeLabel: '가족 초대 코드',
    expiryNotice: (remain: string) => `이 코드는 ${remain} 후에 만료됩니다.`,
    expiredNotice: '코드가 만료되었어요. 새 코드를 받아 주세요.',
    refresh: '새 코드 받기',
    copied: '초대 코드가 복사되었어요! 자녀에게 코드를 공유해주세요.',
    copyFailed: '초대 코드를 복사하지 못했어요.',
    done: '완료',
    title: '자녀를 초대해 연결해요',
    description: '아직 자녀가 가입하지 않았어요. 자녀를 초대해\n할 일 관리를 시작해 보세요!',
    shareTitle: '우가차차 가족 초대',
    shareText: (code: string) => `우가차차에서 함께 미션을 시작해요! 초대 코드: ${code}`,
  },
  consent: {
    title: '약관을 확인해 주세요',
    description: '서비스 이용에 필요한 내용을 확인해 주세요.',
    items: [
      {
        key: 'terms',
        title: '[필수] 서비스 이용약관',
        body: '가입, 자녀 연결, 할 일·보상 이용, 이용 제한 및 탈퇴에 관한 약관입니다.',
        href: 'https://ject.notion.site/oogachaka-terms-of-service',
      },
      {
        key: 'privacy',
        title: '[필수] 개인정보 수집·이용 동의',
        body: '목적: 내 프로필, 기기 연결, 할 일과 보상 관리. 항목: 별명, 생년월일, 활동 기록, 직접 촬영 사진. 기간: 프로필 삭제 또는 부모 탈퇴 시까지(사진은 마감 후 30일). 동의를 거부할 수 있지만 이용이 제한될 수 있어요.',
        href: 'https://ject.notion.site/oogachaka-privacy-policy',
      },
    ],
    policyLink: '개인정보 처리방침 전문 보기',
    policyHref: 'https://ject.notion.site/oogachaka-privacy-policy',
    viewFull: '전문 보기',
    notice:
      '부모 계정의 기본 정보는 계약 이행에 필요한 범위에서 처리합니다. 선택 기능은 필요한 시점에 안내해요.',
    submit: '동의하고 계속하기',
  },
  defaultProfile: {
    title: '기본 프로필 선택',
    optionAriaLabel: (index: number) => `기본 프로필 ${index + 1}`,
    loadFailed: '기본 프로필을 불러오지 못했어요.',
  },
  notification: {
    parent: {
      title: '자녀 소식을 받아볼까요?',
      description: '자녀의 미션 인증이나 요청이 오면 알려드려요.',
    },
    child: {
      title: '할 일 소식을 받아볼까요?',
      description: '새로운 할 일이나 인증 결과를 알려드려요.',
    },
    notice: '알림을 받지 않아도 우가차차의 모든 핵심 기능을 이용할 수 있어요.',
    later: '나중에 설정하기',
    options: [
      { id: 'ALL', label: '모든 알림 받기' },
      { id: 'IMPORTANT', label: '중요한 알림만 받기' },
      { id: 'LATER', label: '나중에 설정하기' },
    ] as const,
    submit: '알림 받기',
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
    expiryNotice: '이 코드는 발급 후 48시간이 지나면 만료됩니다.',
    expired: '초대 코드가 만료되었어요.',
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

export const LOGIN_FAILED_MESSAGE = '로그인하지 못했어요. 다시 시도해 주세요.';

export const DEFAULT_PROFILE_IMAGES = [
  '/images/character/character-01-still.png',
  '/images/character/character-02-still.png',
  '/images/character/character-03-still.png',
  '/images/character/character-04-still.png',
] as const;

export const AUTH_ERROR_MESSAGES: Record<string, string> = {
  AUTH_SOCIAL_LOGIN_FAILED: '로그인하지 못했어요. 다시 시도해 주세요.',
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
  INVALID_REQUEST: '입력값을 다시 확인해 주세요.',
  INVALID_INVITE_CODE: '6자리 초대 코드를 입력해 주세요.',
  FAMILY_INVITE_CODE_NOT_FOUND: '없거나 만료된 코드예요. 보호자에게 새 코드를 받아 주세요.',
  FAMILY_NOT_FOUND: '연결된 가족이 없어요.',
  FORBIDDEN: '보호자만 초대 코드를 만들 수 있어요.',
  ALREADY_IN_FAMILY: '이미 가족에 연결된 계정이에요.',
};
