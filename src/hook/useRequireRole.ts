'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { ROUTES, type Role } from '@/constants/routes';
import { useSessionStore } from '@/store/sessionStore';

// 해당 역할의 로그인 세션이 없으면 온보딩 시작 화면으로 돌려보낸다.
export function useRequireRole(role: Role) {
  const router = useRouter();
  const sessionRole = useSessionStore((state) => state.role);
  const allowed = sessionRole === role;

  useEffect(() => {
    if (!allowed) router.replace(ROUTES.onboarding.start);
  }, [allowed, router]);

  return allowed;
}
