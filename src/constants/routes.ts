export type Role = 'parent' | 'child';

export const ROUTES = {
  onboarding: {
    start: '/onboarding',
    parentSignup: '/onboarding/parent',
    account: '/onboarding/account',
    childProfile: '/onboarding/child',
    invite: '/onboarding/invite',
    inviteCode: '/onboarding/code',
    parentNotification: '/onboarding/notification',
    childNotification: '/onboarding/notification/child',
    childGuide: '/onboarding/guide',
  },
  parent: {
    home: '/parent',
    verify: '/parent/verify',
    verifyRequests: '/parent/verify/requests',
    missionChat: (params?: {
      chatRoomId?: number;
      missionId?: number;
      mode?: 'verify' | 'proposal';
    }) => {
      const search = new URLSearchParams();
      if (params?.chatRoomId) search.set('chatRoomId', String(params.chatRoomId));
      if (params?.missionId) search.set('missionId', String(params.missionId));
      if (params?.mode) search.set('mode', params.mode);
      const query = search.toString();
      return query ? `/parent/verify/chat?${query}` : '/parent/verify/chat';
    },
    verifyDetail: (verificationId: number) =>
      `/parent/verify/detail?verificationId=${verificationId}`,
    verifyRetry: (verificationId: number) =>
      `/parent/verify/retry?verificationId=${verificationId}`,
    missionRegister: '/parent/mission/register',
    missionDetail: (missionId: number) => `/parent/mission/view?missionId=${missionId}`,
    missionEdit: (missionId: number) => `/parent/mission/edit?missionId=${missionId}`,
    missionProposalDetail: (requestId: number) => `/parent/mission/detail?requestId=${requestId}`,
    missionProposalFeedback: (requestId: number) =>
      `/parent/mission/feedback?requestId=${requestId}`,
    market: '/parent/market',
    marketRegister: '/parent/market/register',
    marketDetail: (itemId: number) => `/parent/market/detail?itemId=${itemId}`,
    marketEdit: (itemId: number) => `/parent/market/edit?itemId=${itemId}`,
    marketPurchases: '/parent/market/purchases',
    settings: '/parent/settings',
    settingsProfile: '/parent/settings/profile',
    settingsProfileEdit: (openImageSheet = false) =>
      openImageSheet
        ? '/parent/settings/profile/edit?openImageSheet=1'
        : '/parent/settings/profile/edit',
    settingsChildProfile: '/parent/settings/child-profile',
    settingsChildProfileEdit: (openImageSheet = false) =>
      openImageSheet
        ? '/parent/settings/child-profile/edit?openImageSheet=1'
        : '/parent/settings/child-profile/edit',
    settingsAccount: '/parent/settings/account',
    settingsAccountService: (provider: 'kakao' | 'naver' | 'google') =>
      `/parent/settings/account/service?provider=${provider}`,
    settingsAccountReset: (provider?: 'kakao' | 'naver' | 'google') =>
      provider
        ? `/parent/settings/account/reset?provider=${provider}`
        : '/parent/settings/account/reset',
    settingsFamily: '/parent/settings/family',
    settingsFamilyConsent: '/parent/settings/family/consent',
    settingsFamilyInvite: '/parent/settings/family/invite',
    settingsWithdraw: '/parent/settings/withdraw',
    settingsNotifications: '/parent/settings/notifications',
    settingsNotices: '/parent/settings/notices',
    settingsNoticeDetail: (noticeId: number) =>
      `/parent/settings/notices/detail?noticeId=${noticeId}`,
    settingsInquiry: '/parent/settings/inquiry',
    settingsService: '/parent/settings/service',
    settingsServiceAbout: '/parent/settings/service/about',
    settingsServiceTerms: '/parent/settings/service/terms',
    settingsServicePrivacy: '/parent/settings/service/privacy',
    settingsServiceLicenses: '/parent/settings/service/licenses',
    settingsAppInfo: '/parent/settings/app-info',
  },
  child: {
    home: '/child',
    mission: '/child/mission',
    missionDetail: (missionId: number) => `/child/mission/detail?missionId=${missionId}`,
    missionRequest: '/child/mission/request',
    missionVerify: (missionId: number, edit = false) =>
      `/child/mission/verify?missionId=${missionId}${edit ? '&mode=edit' : ''}`,
    missionResult: (missionId: number) => `/child/mission/result?missionId=${missionId}`,
    missionRetry: (missionId: number) => `/child/mission/retry?missionId=${missionId}`,
    missionChatList: (tab?: 'IN_PROGRESS' | 'REQUEST' | 'ENDED') =>
      tab ? `/child/mission/chat?tab=${tab}` : '/child/mission/chat',
    missionChat: (chatRoomId: number) => `/child/mission/chat/room?chatRoomId=${chatRoomId}`,
    character: '/child/character',
    gacha: '/child/character/gacha',
    market: '/child/market',
    marketDetail: (itemId: number) => `/child/market/detail?itemId=${itemId}`,
    marketPurchases: '/child/market/purchases',
    settings: '/child/settings',
    settingsAccount: '/child/settings/account',
    settingsFamily: '/child/settings/family',
    settingsNotifications: '/child/settings/notifications',
  },
} as const;
