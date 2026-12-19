export type InquiryCategory = 'ALL' | 'ACCOUNT' | 'MISSION' | 'ERROR' | 'POINT';

export interface NoticeItem {
  id: number;
  title: string;
  listTitle: string;
  categoryLabel: string;
  relativeTime: string;
  createdAt: string;
  paragraphs: readonly string[];
}

export interface InquiryFaqItem {
  id: string;
  category: Exclude<InquiryCategory, 'ALL'>;
  title: string;
  body: string;
}

export interface OpenSourceLibraryItem {
  name: string;
  meta: string;
}

export const SUPPORT_EMAIL = 'oogachakateam@gmail.com';

export const INQUIRY_TABS: readonly { id: InquiryCategory; label: string }[] = [
  { id: 'ALL', label: '전체' },
  { id: 'ACCOUNT', label: '계정' },
  { id: 'MISSION', label: '미션' },
  { id: 'ERROR', label: '오류' },
  { id: 'POINT', label: '포인트' },
];

export const MOCK_NOTICES: readonly NoticeItem[] = [
  {
    id: 1,
    listTitle: '중요 · 우가차차 이용 안내',
    title: '우가차차 이용 안내',
    categoryLabel: '중요 공지',
    relativeTime: '2일 전',
    createdAt: '작성일 · 2026.12.11',
    paragraphs: [
      '가족과 함께 작은 약속을 만들고 매일의 성장을 기록해 보세요.',
      '함께 정한 미션을 완료하면 사진으로 인증하고, 부모의 확인 후 포인트와 보상을 받을 수 있어요.',
      '서비스 관련 도움이 필요하면 문의하기를 이용해 주세요.',
    ],
  },
  {
    id: 2,
    listTitle: '가족과 함께 미션을 시작해요',
    title: '가족과 함께 미션을 시작해요',
    categoryLabel: '공지사항',
    relativeTime: '1일 전',
    createdAt: '작성일 · 2026.12.12',
    paragraphs: [
      '보호자가 미션을 등록하거나 자녀가 하고 싶은 미션을 직접 제안할 수 있어요.',
      '완료한 미션을 사진으로 인증하면 보호자 승인 후 포인트와 경험치를 받을 수 있어요.',
      '모은 포인트는 포인트 마켓에서 원하는 보상 쿠폰으로 교환해 보세요.',
    ],
  },
];

export const INQUIRY_FAQS: readonly InquiryFaqItem[] = [
  {
    id: 'point-error',
    category: 'POINT',
    title: '포인트 설정에 오류가 있어요',
    body: '포인트는 숫자만 입력할 수 있어요. 저장이 되지 않거나 보유 포인트가 다르게 보이면 앱을 다시 실행한 뒤 확인해 주세요.',
  },
  {
    id: 'social-login',
    category: 'ACCOUNT',
    title: '간편로그인 연결이 되지않아요',
    body: '카카오·네이버·구글 계정 권한 허용 여부를 확인해 주세요. 계속 연결되지 않으면 기기 정보와 함께 이메일로 문의해 주세요.',
  },
  {
    id: 'mission-verify',
    category: 'MISSION',
    title: '미션 인증 사진이 올라가지 않아요',
    body: '카메라 및 사진 보관함 권한이 허용되어 있는지 확인해 주세요. 네트워크 연결이 불안정할 때도 업로드가 지연될 수 있어요.',
  },
  {
    id: 'app-error',
    category: 'ERROR',
    title: '화면이 멈추거나 알림이 오지 않아요',
    body: '설정 > 알림 설정에서 전체 푸시 알림과 기기 알림 권한을 확인해 주세요. 문제가 계속되면 발생 시점과 기기 정보를 보내주세요.',
  },
];

export const OPEN_SOURCE_LIBRARIES: readonly OpenSourceLibraryItem[] = [
  { name: 'Next.js', meta: '16.0.0 · MIT License' },
  { name: 'React', meta: '19.0.0 · MIT License' },
  { name: 'Tailwind CSS', meta: '4.0.0 · MIT License' },
  { name: 'Zustand', meta: '5.0.0 · MIT License' },
  { name: 'TanStack Query', meta: '5.0.0 · MIT License' },
  { name: 'Day.js', meta: '1.11.23 · MIT License' },
  { name: 'Sonner', meta: '2.0.8 · MIT License' },
  { name: 'Capacitor', meta: '7.4.3 · MIT License' },
];

export const COMMON_SETTINGS_MESSAGES = {
  notifications: {
    title: '알림 설정',
    pushLabel: '전체 푸시 알림',
    appPushTitle: '앱 알림',
    appPushOnBody: '새 미션과 승인 결과, 보상 소식을 알려드려요.',
    appPushOffBody: '앱에서 보내는 푸시 알림을 받지 않아요.',
    devicePermissionTitle: '기기 알림 권한',
    devicePermissionGrantedBody: '기기에서 알림을 허용하고 있어요.',
    devicePermissionDeniedBody: '기기에서 알림이 꺼져 있어 알림을 켜도 받을 수 없어요.',
    devicePermissionPromptBody:
      '아직 기기 알림을 허용하지 않았어요. 허용해야 알림을 받을 수 있어요.',
    devicePermissionUnsupportedBody: '이 환경에서는 기기 알림을 받을 수 없어요.',
    helperText: '부모는 인증·승인 요청을, 자녀는 새 미션·승인 결과를 받아요.',
    requestPermissionLabel: '기기 알림 허용하기',
    openDeviceSettingsLabel: '기기 설정 열기',
    openDeviceSettingsToast: '기기 설정 > 알림에서 우가차차 알림 권한을 허용해 주세요.',
  },
  notices: {
    title: '공지사항',
    detailTitle: '공지 상세',
    emptyTitle: '등록된 공지사항이 없어요',
    emptyBody: '새로운 소식이 생기면 여기서 알려드릴게요.',
  },
  inquiry: {
    title: '문의하기',
    helpTitle: '어떤 도움이 필요하세요?',
    helpBody: '계정, 미션, 포인트 또는 오류에 대해 알려주세요.',
    guideTitle: '이렇게 알려주세요',
    guideBody:
      '문제 상황과 발생 시점, 사용 중인 기기 정보를 적어 주세요. 불필요한 개인정보는 보내지 마세요.',
    replyCaption: '답변은 문의한 이메일로 보내드려요.',
    copyHint: '탭해서 문의 주소를 복사한 후 이메일로 문의를 보낼 수 있어요',
    emailButtonLabel: '이메일로 문의하기',
    copiedToast: `문의 주소(${SUPPORT_EMAIL})를 복사했어요.`,
    mailFallbackToast: `문의 주소(${SUPPORT_EMAIL})를 복사했어요. 메일 앱에서 문의를 보내주세요.`,
  },
  serviceInfo: {
    title: '서비스 정보',
    menuAbout: '우가차차 소개',
    menuTerms: '이용약관',
    menuPrivacy: '개인정보 처리방침',
    menuLicenses: '오픈소스 라이선스',
  },
  about: {
    title: '우가차차 소개',
    cards: [
      {
        title: '우가차차는 어떤 앱인가요?',
        body: '보호자와 자녀가 함께 미션을 정하고, 자녀가 미션을 인증하면 포인트와 경험치를 받아 캐릭터를 키우는 가족 미션 앱이에요.',
      },
      {
        title: '어떻게 사용하나요?',
        body: '보호자는 미션과 보상 상품을 등록하고, 자녀는 미션을 수행한 뒤 사진으로 인증해요. 모은 포인트로 마켓에서 보상을 받을 수 있어요.',
      },
      {
        title: '함께 만들어요',
        body: '자녀도 하고 싶은 미션을 제안할 수 있어요. 보호자와 채팅으로 이야기하며 미션을 정해요.',
      },
    ] as const,
  },
  terms: {
    title: '이용약관',
    effectiveDate: '시행일 · 2026.12.11',
    cards: [
      {
        title: '우가차차 서비스 이용약관',
        body: '본 약관은 우가차차 서비스의 이용 조건 및 절차, 보호자 회원과 자녀 이용자의 권리·의무 및 책임 사항을 규정합니다.',
      },
      {
        title: '가입 및 가족 연결',
        body: '보호자 회원은 카카오·네이버·구글 간편로그인으로 가입할 수 있으며, 발급한 초대 코드를 통해 자녀 기기와 가족 계정을 연결합니다.',
      },
      {
        title: '미션 인증 및 보상 이용',
        body: '보호자가 등록하거나 승인한 미션을 자녀가 사진으로 인증하고 보호자가 승인하면 포인트와 경험치가 지급되며, 모은 포인트는 가족 내 보상 쿠폰으로 교환할 수 있습니다.',
      },
    ] as const,
  },
  privacy: {
    title: '개인정보 처리방침',
    effectiveDate: '시행일자 : 2026년 12월 11일',
  },
  licenses: {
    title: '오픈소스 라이선스',
    noticeTitle: '오픈소스 고지',
    noticeBody: '사용한 라이브러리의 저작권과 라이선스 정보를 제공합니다.',
    footerCaption:
      '각 오픈소스 라이브러리의 저작권은 원저작자에게 있으며 해당 라이선스 조건을 따릅니다.',
  },
  appInfo: {
    title: '앱 정보',
    appTitle: '우가차차',
    appSubtitle: '가족과 함께하는 일상의 성장',
    versionHeading: '앱 버전',
    versionLabel: 'v0.1.0',
    latestTitle: '최신 버전을 사용하고 있어요',
    latestBody: '새로운 소식은 공지사항에서 확인할 수 있어요.',
    updateTitle: '새 버전이 있어요',
    updateBody: '더 나은 이용을 위해 앱을 업데이트해 주세요.',
    updateButtonLabel: '업데이트 하기',
    updateToast: '스토어 업데이트 페이지로 이동할 수 있어요.',
  },
} as const;
