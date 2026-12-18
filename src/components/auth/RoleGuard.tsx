'use client';

import type { ReactNode } from 'react';
import type { Role } from '@/constants/routes';
import { useRequireRole } from '@/hook/useRequireRole';

/** 해당 역할의 세션이 있을 때만 화면을 그리고, 없으면 온보딩으로 보낸다. */
export default function RoleGuard({ role, children }: { role: Role; children: ReactNode }) {
  const allowed = useRequireRole(role);
  return allowed ? children : null;
}
