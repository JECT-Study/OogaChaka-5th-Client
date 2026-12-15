import { create } from 'zustand';
import type { SocialProviderId } from '@/constants/settings';

export interface SettingsProfile {
  nickname: string;
  avatarUrl: string | null;
}

interface ParentSettingsState {
  guardianProfile: SettingsProfile;
  childProfile: SettingsProfile | null;
  isFamilyConnected: boolean;
  pushEnabled: boolean;
  inviteCode: string | null;
  connectedProviders: Record<SocialProviderId, boolean>;
  updateGuardianProfile: (profile: SettingsProfile) => void;
  updateChildProfile: (profile: SettingsProfile) => void;
  deleteChildProfile: () => void;
  disconnectFamily: () => void;
  setPushEnabled: (enabled: boolean) => void;
  regenerateInviteCode: () => string;
  disconnectProvider: (provider: SocialProviderId) => void;
  resetAll: () => void;
}

const INVITE_CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function createInviteCode(): string {
  let result = '';
  for (let i = 0; i < 6; i += 1) {
    result += INVITE_CODE_CHARS[Math.floor(Math.random() * INVITE_CODE_CHARS.length)];
  }
  return result;
}

const INITIAL_STATE = {
  guardianProfile: {
    nickname: '노서현',
    avatarUrl: null,
  },
  childProfile: {
    nickname: '해이니',
    avatarUrl: null,
  },
  isFamilyConnected: true,
  pushEnabled: true,
  inviteCode: null as string | null,
  connectedProviders: {
    kakao: true,
    naver: true,
    google: true,
  },
};

export const useParentSettingsStore = create<ParentSettingsState>((set) => ({
  ...INITIAL_STATE,
  updateGuardianProfile: (guardianProfile) => set({ guardianProfile }),
  updateChildProfile: (childProfile) => set({ childProfile }),
  deleteChildProfile: () => set({ childProfile: null, isFamilyConnected: false }),
  disconnectFamily: () => set({ isFamilyConnected: false }),
  setPushEnabled: (pushEnabled) => set({ pushEnabled }),
  regenerateInviteCode: () => {
    const nextCode = createInviteCode();
    set({ inviteCode: nextCode });
    return nextCode;
  },
  disconnectProvider: (provider) =>
    set((state) => ({
      connectedProviders: {
        ...state.connectedProviders,
        [provider]: false,
      },
    })),
  resetAll: () => set(INITIAL_STATE),
}));
