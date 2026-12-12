export type Role = 'parent' | 'child';

export const ROUTES = {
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
    settingsFamily: '/parent/settings/family',
    settingsWithdraw: '/parent/settings/withdraw',
  },
  child: {
    home: '/child',
    mission: '/child/mission',
    character: '/child/character',
    market: '/child/market',
    marketDetail: (itemId: number) => `/child/market/detail?itemId=${itemId}`,
    marketPurchases: '/child/market/purchases',
    settings: '/child/settings',
  },
} as const;
