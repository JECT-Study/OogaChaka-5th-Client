export type Role = 'parent' | 'child';

export const ROUTES = {
  parent: {
    home: '/parent',
    verify: '/parent/verify',
    verifyRequests: '/parent/verify/requests',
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
