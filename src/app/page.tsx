'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { ROUTES, type Role } from '@/constants/routes';
import { getDevRole, isOnboarded } from '@/lib/role';

// 역할별 온보딩 시작 화면: 보호자는 C01, 자녀는 C08(초대 코드 입력)
const ONBOARDING_START: Record<Role, string> = {
  parent: ROUTES.onboarding.start,
  child: ROUTES.onboarding.inviteCode,
};

// DEV_ROLE 역할로 온보딩을 마쳤으면 그 역할의 홈으로, 아니면 그 역할의 온보딩으로 보낸다.
function resolveEntryRoute() {
  const role = getDevRole();
  return isOnboarded(role) ? ROUTES[role].home : ONBOARDING_START[role];
}

export default function RootPage() {
  const router = useRouter();
  useEffect(() => {
    router.replace(resolveEntryRoute());
  }, [router]);
  return null;
}
