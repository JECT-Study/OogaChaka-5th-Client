import { create } from 'zustand';
import type { ChildProfile, FamilyInvitation } from '@/types/family/types';

type OnboardingState = {
  child: ChildProfile | null;
  invitation: FamilyInvitation | null;
  justConnected: boolean;
  setChild: (child: ChildProfile | null) => void;
  setInvitation: (invitation: FamilyInvitation | null) => void;
  setJustConnected: (value: boolean) => void;
};

export const useOnboardingStore = create<OnboardingState>()((set) => ({
  child: null,
  invitation: null,
  justConnected: false,
  setChild: (child) => set({ child }),
  setInvitation: (invitation) => set({ invitation }),
  setJustConnected: (justConnected) => set({ justConnected }),
}));
