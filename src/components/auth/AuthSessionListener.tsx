'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { ROUTES } from '@/constants';
import { AUTH_LOST_EVENT } from '@/service/auth/authInterceptors';
import { useSessionStore } from '@/store/sessionStore';

export default function AuthSessionListener() {
  const router = useRouter();

  useEffect(() => {
    const onAuthLost = () => {
      useSessionStore.getState().clearSession();
      router.replace(ROUTES.onboarding.start);
    };
    window.addEventListener(AUTH_LOST_EVENT, onAuthLost);
    return () => window.removeEventListener(AUTH_LOST_EVENT, onAuthLost);
  }, [router]);

  return null;
}
