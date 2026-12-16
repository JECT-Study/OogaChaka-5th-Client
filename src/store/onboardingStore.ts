import { create } from 'zustand';
import type { InviteCode } from '@/types/family/types';

type OnboardingState = {
  invite: InviteCode | null;
  justConnected: boolean;
  setInvite: (invite: InviteCode | null) => void;
  setJustConnected: (value: boolean) => void;
};

export const useOnboardingStore = create<OnboardingState>()((set) => ({
  invite: null,
  justConnected: false,
  setInvite: (invite) => set({ invite }),
  setJustConnected: (justConnected) => set({ justConnected }),
}));
