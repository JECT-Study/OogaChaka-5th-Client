'use client';

import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { snackbar } from '@/components';
import { LOGIN_FAILED_MESSAGE, ROUTES } from '@/constants';
import { fetchMyFamily, socialLogin } from '@/service/auth/authApi';
import { tokenStore } from '@/service/auth/tokenStore';
import { useSessionStore } from '@/store/sessionStore';
import type { SocialProvider } from '@/types/auth/types';

export default function CallbackClient() {
  const { provider: rawProvider } = useParams<{ provider: string }>();
  const searchParams = useSearchParams();
  const router = useRouter();
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;

    const provider = String(rawProvider).toUpperCase() as SocialProvider;
    const code = searchParams.get('code');
    const state = searchParams.get('state');
    const saved = tokenStore.getState();
    tokenStore.clearState();

    const fail = () => {
      snackbar(LOGIN_FAILED_MESSAGE, { message: false, position: 'bottom-center' });
      router.replace(ROUTES.onboarding.parentSignup);
    };

    if (searchParams.get('error') || !code || !state || (saved && saved !== state)) {
      fail();
      return;
    }

    socialLogin(provider, code, state)
      .then(async (result) => {
        tokenStore.set(result.tokens);
        const family = await fetchMyFamily();
        const familyConnected = family !== null;
        const { accessToken, refreshToken, accessTokenExpiresIn, refreshTokenExpiresIn } =
          result.tokens;
        useSessionStore.getState().setSession({
          accessToken,
          refreshToken,
          accessTokenExpiresIn,
          refreshTokenExpiresIn,
          user: {
            userId: result.userId,
            nickname: '',
            role: 'PARENT',
            isNewUser: result.isNewUser,
            familyConnected,
          },
        });
        if (family) {
          const waitingChild = family.members.some(
            (member) => member.familyRole === 'CHILD' && !member.connected,
          );
          router.replace(waitingChild ? ROUTES.onboarding.invite : ROUTES.parent.home);
          return;
        }
        router.replace(
          result.isNewUser ? ROUTES.onboarding.account : ROUTES.onboarding.childProfile,
        );
      })
      .catch(fail);
  }, [rawProvider, router, searchParams]);

  return null;
}
