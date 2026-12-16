'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useSyncExternalStore } from 'react';
import { ROUTES, type Role } from '@/constants/routes';
import { useSessionStore } from '@/store/sessionStore';

// 하이드레이션 중에는 zustand가 persist 복원 전 초기값(role: null)을 돌려주므로,
// localStorage 세션 복원이 끝난 뒤에만 역할을 판단한다.
function useSessionHydrated() {
  return useSyncExternalStore(
    (onChange) => useSessionStore.persist.onFinishHydration(onChange),
    () => useSessionStore.persist.hasHydrated(),
    () => false,
  );
}

// 해당 역할의 로그인 세션이 없으면 온보딩 시작 화면으로 돌려보낸다.
export function useRequireRole(role: Role) {
  const router = useRouter();
  const hydrated = useSessionHydrated();
  const sessionRole = useSessionStore((state) => state.role);
  const allowed = hydrated && sessionRole === role;

  useEffect(() => {
    if (hydrated && !allowed) router.replace(ROUTES.onboarding.start);
  }, [hydrated, allowed, router]);

  return allowed;
}
