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
  },
  parent: {
    home: '/parent',
    verify: '/parent/verify',
    market: '/parent/market',
    marketRegister: '/parent/market/register',
    marketDetail: (itemId: number) => `/parent/market/detail?itemId=${itemId}`,
    marketEdit: (itemId: number) => `/parent/market/edit?itemId=${itemId}`,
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
