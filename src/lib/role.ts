import type { Role } from '@/constants/routes';
import { useSessionStore } from '@/store/sessionStore';

const ROLES: readonly Role[] = ['parent', 'child'];

/**
 * .env.local 의 NEXT_PUBLIC_DEV_ROLE 값.
 * 로그인 기능 전까지 앱을 어느 역할로 띄울지 정한다. 값이 없거나 잘못되면 parent로 본다.
 */
export function getDevRole(): Role {
  const value = process.env.NEXT_PUBLIC_DEV_ROLE;
  return ROLES.includes(value as Role) ? (value as Role) : 'parent';
}

/** 현재 사용자 역할. 로그인 세션이 있으면 세션 역할을, 없으면 DEV_ROLE을 쓴다. */
export function getCurrentRole(): Role {
  return useSessionStore.getState().role ?? getDevRole();
}

export function hasSession(): boolean {
  return useSessionStore.getState().accessToken !== null;
}

/** 해당 역할로 온보딩(로그인 또는 초대 코드 인증)을 마친 세션이 있는지 */
export function isOnboarded(role: Role): boolean {
  const { accessToken, role: sessionRole } = useSessionStore.getState();
  return accessToken !== null && sessionRole === role;
}
