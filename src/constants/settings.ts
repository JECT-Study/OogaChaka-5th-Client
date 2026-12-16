export type SocialProviderId = 'kakao' | 'naver' | 'google';

export interface SocialProviderMeta {
  id: SocialProviderId;
  menuLabel: string;
  bannerLabel: string;
  connectedDate: string;
  requiredEmailScope: string;
  bannerVariant: 'kakao' | 'neutral';
}

export const SOCIAL_PROVIDERS: Record<SocialProviderId, SocialProviderMeta> = {
  kakao: {
    id: 'kakao',
    menuLabel: '카카오톡',
    bannerLabel: '카카오 계정 : oogachaka',
    connectedDate: '2026.11.19',
    requiredEmailScope: '(필수) 카카오 계정(이메일)',
    bannerVariant: 'kakao',
  },
  naver: {
    id: 'naver',
    menuLabel: '네이버',
    bannerLabel: '네이버 계정 : oogachaka@naver.com',
    connectedDate: '2026.11.19',
    requiredEmailScope: '(필수) 네이버 계정(이메일)',
    bannerVariant: 'neutral',
  },
  google: {
    id: 'google',
    menuLabel: '구글',
    bannerLabel: '구글 계정 : oogachaka@oogachaka.co.kr',
    connectedDate: '2026.11.19',
    requiredEmailScope: '(필수) 구글 계정(이메일)',
    bannerVariant: 'neutral',
  },
};

export const SOCIAL_PROVIDER_ORDER: readonly SocialProviderId[] = ['kakao', 'naver', 'google'];

export const PARENT_SETTINGS_MESSAGES = {
  main: {
    title: '설정',
    myProfileSubtitle: '프로필 보기',
    childProfileSubtitle: '자녀 프로필 관리',
    menuAccount: '계정 관리',
    menuNotification: '알림 설정',
    menuNotice: '공지사항',
    menuInquiry: '문의하기',
    menuServiceInfo: '서비스 정보',
    menuAppInfo: '앱 정보',
  },
  profile: {
    myTitle: '내 프로필',
    childTitle: '자녀 프로필',
    editTitle: '프로필 설정',
    changeImageLabel: '프로필 이미지 변경',
    nicknameLabel: '닉네임',
    nicknamePlaceholder: '닉네임을 입력해주세요.',
    nicknameHelper: '가족에게 표시되는 이름이에요.',
    accountTypeTitle: '계정 유형',
    guardianAccountTypeBody: '보호자 · 변경할 수 없어요',
    childAccountTypeBody: '자녀 · 변경할 수 없어요',
    viewSaveLabel: '저장',
    editSaveLabel: '저장하기',
    editConfirmLabel: '확인',
    savedToast: '변경 사항을 저장했어요',
    imageTypeError: 'JPEG, PNG 형식의 사진만 올릴 수 있어요.',
    imageSizeError: '사진 용량은 최대 5MB까지 올릴 수 있어요.',
    imageResetUnsupported: '기본 이미지로 초기화는 아직 지원하지 않아요.',
    deleteChildUnsupported: '자녀 프로필 삭제는 아직 지원하지 않아요.',
    loadFailed: '프로필을 불러오지 못했어요.',
    retry: '다시 시도',
    menuDelete: '삭제하기',
    menuEdit: '수정하기',
    imageSheet: {
      title: '프로필 이미지 변경',
      description: '가족에게 표시될 이미지를 설정해주세요.',
      pickFromLibrary: '사진 보관함에서 선택',
      resetToDefault: '기본 이미지로 초기화',
    },
    deleteChildModal: {
      title: '자녀 프로필을 삭제할까요?',
      description:
        '미션, 인증 사진, 포인트와 캐릭터 기록이 삭제되며 복구할 수 없어요. 법령상 보존 정보는 제외돼요.',
      cancelLabel: '취소하기',
      confirmLabel: '삭제하기',
      successToast: '자녀 프로필을 삭제했어요.',
    },
  },
  account: {
    title: '계정 관리',
    loginInfoTitle: '로그인 정보',
    loginInfoBody: '가입한 계정으로 연결되어 있어요.',
    connectedServicesHeading: '연결된 서비스',
    accountEmailHeading: '계정 이메일',
    menuFamily: '가족 연결 관리',
    menuLogout: '로그아웃',
    menuWithdraw: '회원 탈퇴',
    logoutModal: {
      title: '로그아웃할까요?',
      description: '이 기기에서 로그아웃해요. 다시 로그인하면 얼마든지 계속 이용할 수 있어요.',
      cancelLabel: '취소하기',
      confirmLabel: '로그아웃하기',
      successToast: '로그아웃했어요.',
    },
  },
  connectedService: {
    title: '연결된 서비스',
    connectedDateLabel: (date: string) => `연결일자: ${date}`,
    usageInfoLabel: '서비스 이용 정보',
    profileScope: '(필수) 프로필 정보(닉네임/프로필 사진)',
    disconnectLabel: '연결 해제하기',
  },
  accountReset: {
    title: '정보 초기화',
    connectedAccountLabel: '연결된 계정',
    connectedDateLabel: (date: string) => `연결일자: ${date}`,
    usageInfoLabel: '서비스 이용 정보',
    profileScope: '(필수) 프로필 정보(닉네임/프로필 사진)',
    disconnectLabel: '연결 해제하기',
    saveLabel: '저장',
    disconnectedToast: '계정 연결을 해제했어요.',
    savedToast: '변경 사항을 저장했어요.',
  },
  family: {
    title: '가족 연결 관리',
    childCardName: (nickname: string) => `${nickname} · 자녀`,
    childCardSubtitle: '프로필 보기',
    connectionTitle: '가족 연결',
    connectionBody: '연결된 가족과 미션과 보상을 함께 관리해요.',
    menuConsent: '보호자 동의 확인',
    menuInvite: '가족 초대',
    menuDisconnect: '연결 해제',
    emptyTitle: '아직 연결된 가족이 없어요',
    emptyBody: '가족과 연결하고 함께 미션을 시작해 보세요.',
    shareInviteCodeLabel: '초대 코드 공유',
    disconnectUnsupported: '가족 연결 해제는 아직 지원하지 않아요.',
    loadFailed: '가족 정보를 불러오지 못했어요.',
    retry: '다시 시도',
    disconnectModal: {
      title: '가족 연결을 해제할까요?',
      description: '진행 중인 미션과 보상, 포인트에 영향이 갈 수 있으니 유의해서 해제해주세요.',
      cancelLabel: '취소하기',
      confirmLabel: '연결 해제하기',
      successToast: '가족 연결을 해제했어요.',
    },
  },
  familyConsent: {
    title: '보호자 동의 확인',
    statusBanner: '법정대리인 동의 완료',
    consentDateLabel: '동의일자: 2026.11.19',
    agreedItemsHeading: '동의한 항목',
    items: ['(필수) 자녀 개인정보 수집·이용 동의', '(필수) 법정대리인 확인'] as const,
  },
  familyInvite: {
    title: '가족 연결 관리',
    inviteCardTitle: '가족 초대',
    inviteCardBody: '초대 코드를 가족에게 전달해 주세요.',
    codeCardTitle: '초대 코드',
    maskedCode: '••••••',
    helperText: '코드가 만료되면 새 코드를 받을 수 있어요.',
    newCodeLabel: '새 코드 받기',
    saveLabel: '저장',
    newCodeToast: '새 초대 코드를 발급했어요.',
    savedToast: '초대 코드를 저장했어요.',
    expiresAt: (time: string) => `${time}까지 사용할 수 있어요.`,
  },
  withdraw: {
    title: '회원 탈퇴',
    cards: [
      {
        id: 'notice',
        title: '탈퇴 전 꼭 확인해 주세요',
        body: '가족 연결과 활동 기록에 영향을 줄 수 있어요.',
      },
      {
        id: 'reset',
        title: '정보 초기화',
        body: '가족 연결과 활동 기록에 영향을 줄 수 있어요.',
      },
      {
        id: 'activity',
        title: '미션 · 보상 · 포인트',
        body: '진행 중인 활동과 보상 내역을 먼저 확인해 주세요.',
      },
      {
        id: 'privacy',
        title: '사진과 개인정보',
        body: '인증 사진 등 업로드한 데이터의 처리 기준을 확인해 주세요.',
      },
    ] as const,
    privacyGuideLabel: '개인정보 보관·삭제 안내',
    acknowledgeLabel: '탈퇴 안내를 확인했어요',
    continueLabel: '탈퇴 계속하기',
    confirmModal: {
      title: '정말 떠나시나요?',
      description:
        '회원을 탈퇴하면 더 이상 해당 계정 및 기록을 이용할 수 없어요. 계속 탈퇴하시겠어요?',
      cancelLabel: '취소하기',
      confirmLabel: '회원 탈퇴하기',
    },
    confirmWithChildModal: {
      title: '정말 탈퇴하시겠어요?',
      description:
        '부모 계정과 자녀 프로필, 활동 기록이 함께 삭제돼요. 남은 포인트와 교환한 쿠폰을 먼저 확인해 주세요.',
      cancelLabel: '취소하기',
      confirmLabel: '탈퇴하기',
    },
    successToast: '회원 탈퇴가 완료되었어요.',
  },
} as const;
