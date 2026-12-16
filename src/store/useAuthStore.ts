import { create } from 'zustand';
import type { Role } from '@/constants/routes';
import { getCurrentRole } from '@/lib/role';

interface AuthState {
  role: Role;
  selectedChildId: number | null;
  accessToken: string | null;
  setRole: (role: Role) => void;
  setSelectedChildId: (childId: number | null) => void;
  setAccessToken: (accessToken: string | null) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  role: getCurrentRole(),
  selectedChildId: null,
  accessToken: null,
  setRole: (role) => set({ role }),
  setSelectedChildId: (selectedChildId) => set({ selectedChildId }),
  setAccessToken: (accessToken) => set({ accessToken }),
}));
