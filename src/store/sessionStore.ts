import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { Role } from '@/constants/routes';
import type { AuthSession } from '@/types/auth/types';

type SessionState = {
  accessToken: string | null;
  refreshToken: string | null;
  role: Role | null;
  nickname: string | null;
  setSession: (session: AuthSession) => void;
  setNickname: (nickname: string) => void;
  clearSession: () => void;
};

const EMPTY = { accessToken: null, refreshToken: null, role: null, nickname: null };

export const useSessionStore = create<SessionState>()(
  persist(
    (set) => ({
      ...EMPTY,
      setSession: ({ accessToken, refreshToken, user }) =>
        set({
          accessToken,
          refreshToken,
          role: user.role === 'PARENT' ? 'parent' : 'child',
          nickname: user.nickname,
        }),
      setNickname: (nickname) => set({ nickname }),
      clearSession: () => set(EMPTY),
    }),
    {
      name: 'oogachaka-session',
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
